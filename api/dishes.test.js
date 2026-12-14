const test = require('node:test');
const assert = require('node:assert/strict');
const { validateDish, createStore } = require('./dishes');
const dish = { name: 'Egg', description: 'Boiled', category: 'Breakfast', price: 5.25, calories: 155.1, waiting_time: 15, is_active: true, daytime: 'morning', image: '' };

test('numeric fields stay numeric and decimal calories are retained', () => assert.deepEqual(validateDish(dish), dish));
for (const [field, value] of [['price', '€5'], ['price', '5'], ['price', -1], ['price', 5.123], ['calories', '155,1 kcal'], ['calories', NaN], ['waiting_time', '15 min'], ['waiting_time', 1.5], ['waiting_time', -1], ['is_active', 'false'], ['category', ' '], ['image', 'javascript:alert(1)'], ['name', ' ']]) {
  test(`rejects invalid ${field}: ${value}`, () => assert.throws(() => validateDish({ ...dish, [field]: value })));
}
test('zero is valid', () => assert.equal(validateDish({ ...dish, price: 0, calories: 0, waiting_time: 0 }).price, 0));
test('create, update, lookup and delete', () => {
  const s = createStore([{ ...dish, _id: 1 }]);
  const created = s.save({ ...dish, name: 'Tea' });
  assert.equal(created.created, true);
  assert.equal(s.all().length, 2);
  assert.equal(s.get('1').name, 'Egg');
  assert.equal(s.save({ ...dish, _id: '1', price: 9 }).data.price, 9);
  assert.equal(s.save({ ...dish, _id: 'missing' }), null);
  assert.equal(s.remove('1'), true);
  assert.equal(s.remove('1'), false);
  assert.equal(s.get('1'), null);
});
test('invalid updates never mutate the store', () => {
  const s = createStore([{ ...dish, _id: 1 }]);
  assert.throws(() => s.save({ ...dish, _id: 1, price: '5' }));
  assert.equal(s.get(1).price, 5.25);
});
