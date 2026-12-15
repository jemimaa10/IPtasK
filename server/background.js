let waitUntil = null;
if (process.env.VERCEL) {
  try {
    ({ waitUntil } = await import('@vercel/functions'));
  } catch {
  }
}

export function background(promise, label = 'background') {
  const safe = Promise.resolve(promise).catch((err) => console.error(`[${label}]`, err?.message || err));
  waitUntil?.(safe);
  return safe;
}
