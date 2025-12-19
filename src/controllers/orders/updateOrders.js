const { ordersCollection } = require('../../db/getCollection')

const { getOrdersFetch } = require('../../utils/getOrdersFetch');

const updateOrders = async () => {

    let freshOrderIds = [];

    //find orders from DB where orderStatus is not in ['finished', 'lost', 'false']
    try {
        const freshOrderIdsObj = await ordersCollection
            .find({ 'orderDetails.orderStatus': { '$in': ['finished', 'lost', 'false'] } })
            .project({ orderId: 1, _id: 0 })
            .toArray();

        freshOrderIdsObj.forEach(freshOrder => {
            freshOrderIds.push(freshOrder.orderId);
        })

    } catch (error) {
        console.error('Getting fresh orders failed', error);
    }

    const orders = await getOrdersFetch({ ordersIds: freshOrderIds });

    try {
        const updateOperations = orders.map(({ _id, ...order }) => {
            return {
                updateOne: {
                    filter: {
                        orderId: order.orderId
                    },
                    update: {
                        $set: order
                    },
                    upsert: true
                }
            }
        })
        await ordersCollection.bulkWrite(updateOperations)
        console.log('Existing orders were updated in DB');
    } catch (error) {
        console.error('Updating of existing orders was failed', error);
    }
}

module.exports = {
    updateOrders
}
