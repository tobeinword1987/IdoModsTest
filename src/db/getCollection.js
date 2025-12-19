const { dbClient } = require('./dbConnection');
const config = require('../../config');

const database = dbClient.db(config.dbName);
const ordersCollection = database.collection('orders');

module.exports = {
    ordersCollection
}
