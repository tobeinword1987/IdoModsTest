const express = require('express')
const getOrders = require('./orders/getOrders')
const routers = express.Router()

// middleware that is specific to this router
const checkAuth = (req, res, next) => {
  console.log('Authorization is checked')
  next()
}
routers.use(checkAuth);

routers.get('/orders', getOrders);

routers.get('/orders/:orderId', (req, res) => {
  res.send('Order info')
});

module.exports = routers
