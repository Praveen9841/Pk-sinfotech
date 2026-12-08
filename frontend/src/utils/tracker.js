const SESSION_KEY = 'pks_visitor_session_id';

export function getVisitorSessionId() {
  try {
    let id = window.localStorage.getItem(SESSION_KEY);
    if (!id) {
      id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return `sess_${Date.now()}`;
  }
}

export async function trackVisit(path) {
  try {
    const sessionId = getVisitorSessionId();
    await fetch('/api/track-visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path,
        sessionId,
        referrer: document.referrer || '',
      }),
    });
  } catch {
    // Analytics should never block the user experience
  }
}

export async function trackCartEvent({ itemId, itemName, priceLabel, action }) {
  try {
    const sessionId = getVisitorSessionId();
    await fetch('/api/cart-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        itemId,
        itemName,
        priceLabel,
        action,
      }),
    });
  } catch {
    // Analytics should never block the user experience
  }
}
