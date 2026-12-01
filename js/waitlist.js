function joinWaitlist(list, email) {
  const current = Array.isArray(list) ? [...list] : [];
  if (typeof email !== 'string') {
    return current;
  }
  const normalized = email.trim().toLowerCase();
  const atIndex = normalized.indexOf('@');
  if (atIndex === -1 || normalized.indexOf('.', atIndex + 1) === -1) {
    return current;
  }
  if (current.includes(normalized)) {
    return current;
  }
  return [...current, normalized];
}

module.exports = { joinWaitlist };
