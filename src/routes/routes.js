const express = require('express')
const routers = express.Router()

const { getOrder } = require('../controllers/orders/getOrder');
const { getOrders } = require('../controllers/orders/getOrders');

const apiKey = process.env['X-API-KEY-INTERNAL'];

if (!apiKey) {
    console.error('X-API-KEY-INTERNAL env should be set');
    throw new Error('X-API-KEY-INTERNAL env should be set');
}

const checkAuth = (req, res, next) => {
  //In real app, api key will be based on users which will use this app.
  // Each user will have it's own key, also jwt will be checked here
  if(!req.headers['x-api-key'] || (req.headers['x-api-key'] !== apiKey)) {
    res.statusCode = 401;
    res.send('Authorization failed');
    return;
  }
  console.log('Authorization was checked successfully')
  next()
}
routers.use(checkAuth);

routers.get('/orders', getOrders);

routers.get('/orders/:orderId', getOrder);

module.exports = routers
