const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./server');
const dish = { name: 'Egg', description: 'Boiled', category: 'Breakfast', price: 5, calories: 155.1, waiting_time: 15, is_active: true, image: '', daytime: 'morning' };

test('HTTP contracts and non-destructive GET', async () => {
  const server = createApp([{ ...dish, _id: 1 }]).listen(0, '127.0.0.1');
  try {
    await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
    const root = `http://127.0.0.1:${server.address().port}/api/dishes`;
    const put = body => fetch(root, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    assert.equal((await fetch(root + '/clear')).status, 404);
    assert.equal((await (await fetch(root)).json()).data.length, 1);
    assert.equal((await put({ ...dish, price: '€5' })).status, 400);
    const created = await put({ ...dish, name: 'Tea' });
    assert.equal(created.status, 201);
    const id = (await created.json()).data._id;
    assert.equal((await put({ ...dish, _id: id, price: 10 })).status, 200);
    assert.equal((await (await fetch(root + '/' + id)).json()).data.price, 10);
    assert.equal((await put({ ...dish, _id: 'missing' })).status, 404);
    assert.equal((await fetch(root + '/' + id, { method: 'DELETE' })).status, 200);
    assert.equal((await fetch(root + '/' + id)).status, 404);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
