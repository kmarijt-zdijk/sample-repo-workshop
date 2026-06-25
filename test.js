const assert = require('assert');
const { factorial, power } = require('./factorial');

// factorial tests
assert.strictEqual(factorial(0), 1n, '0! should be 1');
assert.strictEqual(factorial(1), 1n, '1! should be 1');
assert.strictEqual(factorial(5), 120n, '5! should be 120');

// power tests
assert.strictEqual(power(3, 4), 81n, '3^4 should be 81');
assert.strictEqual(power(2, 0), 1n, '2^0 should be 1');

console.log('All tests passed');
