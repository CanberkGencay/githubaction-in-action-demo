const add = require('./app.js');

test('sollte 2 + 3 zu 5 addieren', () => {
  expect(add(2, 3)).toBe(5);
});

test('sollte -1 + 1 zu 0 addieren', () => {
  expect(add(-1, 1)).toBe(0);
});