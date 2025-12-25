const { ordersCollection } = require('../../db/getCollection')

const { getOrdersFetch } = require('../../utils/getOrdersFetch');

const addNewOrders = async () => {

    const filter = {};
    const sort = {
        'orderDetails.orderAddDate': -1
    };
    const limit = 1;

    const sortedOrders = await ordersCollection
        .find(filter, { sort, limit })
        .toArray();

    const lastDbOrder = sortedOrders[0];

    const orders = (await getOrdersFetch({
        ordersRange: {
            ordersDateRange: {
                ordersDateBegin: lastDbOrder.orderDetails.orderAddDate,
                ordersDateType: 'add'
            }
        }
    })).filter(order => order.orderSerialNumber !== lastDbOrder.orderSerialNumber);

    try {
        if (orders.length > 0) {
            await ordersCollection.insertMany(orders);
            console.log('New orders were added')
        } else {
            console.log('There are no new orders')
        }

    } catch (error) {
        console.error('Adding new orders to the DB failed', error);
    }
}

module.exports = {
    addNewOrders
}
