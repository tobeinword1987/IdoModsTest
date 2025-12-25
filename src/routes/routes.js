const express = require('express')
const md5 = require('md5');
const routers = express.Router()

const { getOrder } = require('../controllers/orders/getOrder');
const { getOrders } = require('../controllers/orders/getOrders');

const apiKey = process.env['X_API_KEY_INTERNAL'] || '';
const hashedApiKey = md5(apiKey);

const checkAuth = (req, res, next) => {
  console.log(req.url);
  console.log(req.query.apiKey);
  console.log(req.url.split('?')[0]);
  const apiKeyQuery = req.query['apiKey'] || '';
  //In real app, api key will be based on users which will use this app.
  // Each user will have it's own key, also jwt will be checked here
  if (req.headers['x-api-key'] !== apiKey) {
    if (((req.url.split('?')[0] === '/orders') && (hashedApiKey !== apiKeyQuery)) || (req.url.split('?')[0] !== '/orders')) {
      res.statusCode = 401;
      res.send('Authorization failed');
      return;
    }
  }
  console.log('Authorization was checked successfully')
  next()
}
routers.use(checkAuth);

routers.get('/orders', getOrders);

routers.get('/orders/:orderId', getOrder);

module.exports = routers
