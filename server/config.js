import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

try {
  if (process.env.NODE_ENV !== 'test') process.loadEnvFile(path.join(ROOT, '.env'));
} catch {
}

export const PORT = Number(process.env.PORT) || 3000;
export const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
export const GEMINI_MODELS = (process.env.GEMINI_MODEL || 'gemini-3.5-flash,gemini-flash-lite-latest,gemini-3.1-flash-lite')
  .split(',')
  .map((m) => m.trim())
  .filter(Boolean);
export const UPLOAD_DIR = path.join(ROOT, 'uploads');
export const DATABASE_URL = process.env.DATABASE_URL || '';
export const DB_PATH = process.env.IPTASK_DB_PATH || path.join(ROOT, 'data', 'pglite');
export const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
export const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';
export const STORAGE_BUCKET = process.env.STORAGE_BUCKET || 'iptask';
export const IS_PROD = process.env.NODE_ENV === 'production';
export const TRUST_PROXY = process.env.TRUST_PROXY || (IS_PROD ? '1' : '');
export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
export const PUBLIC_URL = (process.env.PUBLIC_URL || '').replace(/\/+$/, '');
export const CRON_SECRET = process.env.CRON_SECRET || '';
export const SESSION_DAYS = 30;
export const SCHEDULER_INTERVAL_MS = 60_000;
