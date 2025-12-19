const { ordersCollection } = require('../../db/getCollection')
const { getOrdersFetch } = require('../../utils/getOrdersFetch');

const fillDb = async () => {
    const orders = await getOrdersFetch({ shippmentStatus: 'all' });

    try {
        await ordersCollection.insertMany(orders);
    } catch (error) {
        console.error('Adding initial orders to the DB failed', error);
    }

    console.log('Database was fullfilled with existing orders')
}

module.exports = {
    fillDb
}
