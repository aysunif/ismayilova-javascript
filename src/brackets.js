function isValidSequence(sequence) {
  if (!sequence || typeof sequence !== 'string') {
    throw new Error('Invalid sequence');
  }

  const stack = [];
  const map = {
    ')': '(',
    ']': '['
  };

  for (let char of sequence) {
    if (char === '(' || char === '[') {
      stack.push(char);
    } else if (char === ')' || char === ']') {
      if (stack.pop() !== map[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

module.exports = { isValidSequence };