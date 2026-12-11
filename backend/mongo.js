import crypto from 'node:crypto';
import { MongoClient, ObjectId } from 'mongodb';

let cachedClientPromise = null;

export function hasMongoConfig() {
  return Boolean(String(process.env.MONGODB_URI || '').trim());
}

function getMongoUri() {
  return String(process.env.MONGODB_URI || '').trim().replace(/^['"]|['"]$/g, '');
}

function getDbName() {
  return String(process.env.MONGODB_DB_NAME || 'pks_infotech').trim() || 'pks_infotech';
}

async function getStaffCollection() {
  if (!hasMongoConfig()) {
    throw new Error('MONGODB_URI is not configured on the server.');
  }

  if (!cachedClientPromise) {
    const client = new MongoClient(getMongoUri(), {
      serverSelectionTimeoutMS: 8000,
    });
    cachedClientPromise = client.connect().catch((err) => {
      cachedClientPromise = null;
      throw err;
    });
  }

  const client = await cachedClientPromise;
  const db = client.db(getDbName());
  const collection = db.collection('staff');
  await collection.createIndex({ username: 1 }, { unique: true });
  return collection;
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function serializeStaff(doc) {
  return {
    id: String(doc._id),
    name: doc.name,
    email: doc.email,
    username: doc.username,
    role: doc.role,
    department: doc.department || 'General',
    active: Boolean(doc.active),
    created_at: doc.created_at,
  };
}

export async function listStaff() {
  const col = await getStaffCollection();
  const docs = await col.find({}, { projection: { password_hash: 0 } }).sort({ created_at: -1 }).toArray();
  return docs.map(serializeStaff);
}

export async function createStaff({ name, email, username, password, role, department }) {
  const col = await getStaffCollection();
  const cleanUsername = String(username || '').trim().toLowerCase();
  const doc = {
    name: String(name || '').trim(),
    email: String(email || '').trim().toLowerCase(),
    username: cleanUsername,
    password_hash: hashPassword(password),
    role: role === 'admin' ? 'admin' : 'viewer',
    department: String(department || 'Operations').trim(),
    active: true,
    created_at: new Date().toISOString(),
  };

  try {
    const result = await col.insertOne(doc);
    return serializeStaff({ ...doc, _id: result.insertedId });
  } catch (err) {
    if (err.code === 11000) {
      throw new Error('A staff member with this username already exists.');
    }
    throw err;
  }
}

export async function updateStaff(id, updates) {
  if (!ObjectId.isValid(id)) {
    throw new Error('Invalid staff ID.');
  }
  const col = await getStaffCollection();
  const setFields = {};
  if (typeof updates.active === 'boolean') {
    setFields.active = updates.active;
  }
  if (updates.role === 'admin' || updates.role === 'viewer') {
    setFields.role = updates.role;
  }
  if (typeof updates.department === 'string' && updates.department.trim()) {
    setFields.department = updates.department.trim();
  }

  await col.updateOne({ _id: new ObjectId(id) }, { $set: setFields });
}

export async function deleteStaff(id) {
  if (!ObjectId.isValid(id)) {
    throw new Error('Invalid staff ID.');
  }
  const col = await getStaffCollection();
  await col.deleteOne({ _id: new ObjectId(id) });
}

export async function verifyStaffLogin(username, password) {
  if (!hasMongoConfig()) return null;
  const col = await getStaffCollection();
  const cleanUsername = String(username || '').trim().toLowerCase();
  const doc = await col.findOne({ username: cleanUsername });
  if (!doc || !doc.active) return null;
  if (!verifyPassword(password, doc.password_hash)) return null;
  return serializeStaff(doc);
}
