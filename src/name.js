function checkName(name) {
  if (!name || typeof name !== 'string') {
    throw new Error('Invalid name input');
  }

  const normalized = name.trim().toLowerCase();

  if (normalized === 'john') {
    return 'Hello, John';
  }

  return 'There is no such name';
}

module.exports = { checkName };