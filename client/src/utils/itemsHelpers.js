export function filterItems(items, field, text) {
  if (!field || text === '') return items;
  const search = text.toLowerCase()

  return items.filter((item) => {
    const value = item[field];
    if (value === undefined || value === null) return false;
    if (typeof value === 'string') {
      return value.toLowerCase().includes(search);
    }
    return String(value) === text;
  });
}

export function sortItems(items, field) {
  if (!field) return items;
  return [...items].sort((a, b) => {
    const first = a[field];
    const second = b[field];
    if (typeof first === 'string' && typeof second === 'string') {
      return first.localeCompare(second, 'en');
    }
    return Number(first) - Number(second);
  });
}

export const resolvePermission = (permission, item) =>
  typeof permission === 'function' ? permission(item) : permission;