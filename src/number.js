function checkNumber(num) {
  if (num === undefined || num === null || num === '') {
    throw new Error('Input cannot be empty');
  }

  const number = Number(num);

  if (isNaN(number)) {
    throw new Error('Invalid number');
  }

  return number > 7 ? 'Hello' : 'Number is not greater than 7';
}

module.exports = { checkNumber };