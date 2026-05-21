export const toFloat = (v: unknown, d = 0) => {
  if (v == null) return d;
  const n = parseFloat(String(v));
  return Number.isFinite(n) ? n : d;
};

export const formatPrice = (v: unknown) =>
  `${toFloat(v).toLocaleString('ru-RU', { maximumFractionDigits: 0 })} ₽`;

export const formatDate = (v?: string | null) => {
  if (!v) return '—';
  try {
    const d = new Date(v);
    return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
  } catch {
    return String(v).slice(0, 10);
  }
};

export const roleLabel = (role?: string) =>
  ({ ADMIN: 'Администратор', MASTER: 'Мастер', CLIENT: 'Клиент' }[role ?? ''] ?? role ?? '');
