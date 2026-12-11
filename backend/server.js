import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildLogoutCookie,
  buildSessionCookie,
  createSessionToken,
  getAdminFromRequest,
  safeCompare,
} from './auth.js';
import {
  createServiceRequest,
  getAnalyticsData,
  recordCartEvent,
  recordVisit,
  updateServiceRequestStatus,
} from './store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../frontend/dist');

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const ALLOWED_CART_ACTIONS = new Set(['add', 'remove', 'clear']);
const ALLOWED_REQUEST_STATUSES = new Set(['pending', 'contacted', 'in_progress', 'completed']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));

// Health check for Render
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Track page visits
app.post('/api/track-visit', async (req, res) => {
  try {
    const pagePath = String(req.body?.path || '/').slice(0, 200);
    const sessionId = String(req.body?.sessionId || '').trim().slice(0, 100);
    const referrer = String(req.body?.referrer || '').slice(0, 300);
    const userAgent = String(req.headers['user-agent'] || '').slice(0, 300);

    if (!sessionId) {
      return res.status(400).json({ error: 'sessionId is required' });
    }

    await recordVisit({
      path: pagePath,
      session_id: sessionId,
      referrer: referrer || null,
      user_agent: userAgent || null,
    });

    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error('track-visit error:', err.message);
    return res.status(500).json({ error: 'Failed to record visit' });
  }
});

// Track cart add/remove/clear actions
app.post('/api/cart-event', async (req, res) => {
  try {
    const sessionId = String(req.body?.sessionId || '').trim().slice(0, 100);
    const itemId = String(req.body?.itemId || '').trim().slice(0, 100);
    const itemName = String(req.body?.itemName || '').trim().slice(0, 150);
    const priceLabel = String(req.body?.priceLabel || '').trim().slice(0, 80);
    const action = String(req.body?.action || '').trim();

    if (!sessionId || !itemId || !itemName || !ALLOWED_CART_ACTIONS.has(action)) {
      return res.status(400).json({ error: 'Invalid cart event payload' });
    }

    await recordCartEvent({
      session_id: sessionId,
      item_id: itemId,
      item_name: itemName,
      price_label: priceLabel || null,
      action,
    });

    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error('cart-event error:', err.message);
    return res.status(500).json({ error: 'Failed to record cart event' });
  }
});

// Submit e-commerce-style service request from cart
app.post('/api/service-requests', async (req, res) => {
  try {
    const customerName = String(req.body?.customerName || '').trim().slice(0, 120);
    const customerEmail = String(req.body?.customerEmail || '').trim().slice(0, 150);
    const customerPhone = String(req.body?.customerPhone || '').trim().slice(0, 40);
    const companyName = String(req.body?.companyName || '').trim().slice(0, 120);
    const notes = String(req.body?.notes || '').trim().slice(0, 1000);
    const sessionId = String(req.body?.sessionId || '').trim().slice(0, 100);
    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];

    if (!customerName || customerName.length < 2) {
      return res.status(400).json({ error: 'Please enter your name.' });
    }
    if (!customerEmail || !EMAIL_REGEX.test(customerEmail)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (rawItems.length === 0) {
      return res.status(400).json({ error: 'Please select at least one service package.' });
    }

    const items = rawItems.slice(0, 20).map((item) => ({
      id: String(item.id || '').slice(0, 100),
      name: String(item.name || '').slice(0, 150),
      category: String(item.category || '').slice(0, 80),
      priceLabel: String(item.priceLabel || '').slice(0, 80),
    }));

    const requestCode = `PKS-${Math.floor(1000 + Math.random() * 9000)}`;

    await createServiceRequest({
      request_code: requestCode,
      customer_name: customerName,
      customer_email: customerEmail,
      customer_phone: customerPhone || null,
      company_name: companyName || null,
      notes: notes || null,
      items,
      status: 'pending',
      session_id: sessionId || null,
    });

    return res.status(201).json({ ok: true, requestCode });
  } catch (err) {
    console.error('service-requests error:', err.message);
    return res.status(500).json({ error: 'Failed to submit service request' });
  }
});

// Admin login
app.post('/api/admin/login', (req, res) => {
  try {
    const expectedUser = process.env.ADMIN_USERNAME;
    const expectedPass = process.env.ADMIN_PASSWORD;

    if (!expectedUser || !expectedPass) {
      return res.status(500).json({
        error: 'ADMIN_USERNAME and ADMIN_PASSWORD environment variables are not configured on the server.',
      });
    }

    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '');

    if (!safeCompare(username, expectedUser) || !safeCompare(password, expectedPass)) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = createSessionToken(username);
    const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
    res.setHeader('Set-Cookie', buildSessionCookie(token, isHttps));
    return res.json({ authenticated: true, username });
  } catch (err) {
    console.error('admin login error:', err.message);
    return res.status(500).json({ error: 'Authentication error' });
  }
});

// Admin logout
app.post('/api/admin/logout', (req, res) => {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  res.setHeader('Set-Cookie', buildLogoutCookie(isHttps));
  return res.json({ authenticated: false });
});

// Protected admin analytics endpoint
app.get('/api/admin/analytics', async (req, res) => {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { visits, cartEvents, serviceRequests = [], storage } = await getAnalyticsData();

    const uniqueVisitorSessions = new Set(visits.map((v) => v.session_id));
    const addEvents = cartEvents.filter((e) => e.action === 'add');
    const uniqueCartMembers = new Set(addEvents.map((e) => e.session_id));

    const packageCounts = {};
    for (const ev of addEvents) {
      packageCounts[ev.item_name] = (packageCounts[ev.item_name] || 0) + 1;
    }

    const topPackages = Object.entries(packageCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    return res.json({
      admin: admin.sub,
      storage,
      summary: {
        totalVisits: visits.length,
        uniqueVisitors: uniqueVisitorSessions.size,
        totalCartAdds: addEvents.length,
        uniqueCartMembers: uniqueCartMembers.size,
        totalServiceRequests: serviceRequests.length,
      },
      topPackages,
      recentVisits: visits.slice(0, 20),
      recentCartEvents: cartEvents.slice(0, 25),
      serviceRequests: serviceRequests.slice(0, 50),
    });
  } catch (err) {
    console.error('admin analytics error:', err.message);
    return res.status(500).json({ error: `Failed to load analytics: ${err.message}` });
  }
});

// Admin update service request status
app.patch('/api/admin/service-requests/:id', async (req, res) => {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { id } = req.params;
    const status = String(req.body?.status || '').trim();
    if (!id || !ALLOWED_REQUEST_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Invalid request status' });
    }

    await updateServiceRequestStatus(id, status);
    return res.json({ ok: true, id, status });
  } catch (err) {
    console.error('update service request error:', err.message);
    return res.status(500).json({ error: 'Failed to update status' });
  }
});

// Serve static Vite build and SPA fallback
app.use(express.static(DIST_DIR));

app.use((_req, res) => {
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`PK's Info Tech server running on port ${PORT}`);
});
