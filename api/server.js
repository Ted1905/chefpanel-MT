const express = require('express');
const cors = require('cors');
const seed = require('./seed');
const { createStore } = require('./dishes');

function createApp(data = seed) {
  const app = express();
  const store = createStore(data);
  const origin = process.env.APP_ORIGIN || 'http://localhost:8080';
  app.use(cors({ origin }));
  app.use(express.json({ limit: '32kb' }));
  const fail = (res, status, message) => res.status(status).json({ status: 'Failed', message });
  app.get('/api/dishes', (req, res) => res.json({ status: 'OK', data: store.all() }));
  app.get('/api/dishes/:id', (req, res) => {
    const dish = store.get(req.params.id);
    if (!dish) return fail(res, 404, 'Dish not found.');
    res.json({ status: 'OK', data: dish });
  });
  app.put('/api/dishes', (req, res) => {
    try {
      const result = store.save(req.body);
      if (!result) return fail(res, 404, 'Dish not found.');
      res.status(result.created ? 201 : 200).json({ status: 'OK', data: result.data });
    } catch (error) { fail(res, 400, error.message); }
  });
  app.delete('/api/dishes/:id', (req, res) => {
    if (!store.remove(req.params.id)) return fail(res, 404, 'Dish not found.');
    res.json({ status: 'OK', message: 'Dish deleted' });
  });
  app.use((req, res) => fail(res, 404, 'Endpoint not found.'));
  app.use((error, req, res, next) => fail(res, error.status === 413 ? 413 : 400, 'Invalid request body.'));
  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT || 9000);
  createApp().listen(port, '127.0.0.1', () => console.log(`ChefPanel API: http://localhost:${port}`));
}
module.exports = { createApp };
