const { ordersCollection } = require('../../db/getCollection')

const getOrder = async (req, res) => {

    const orderId = req.params.orderId;

    try {

        const filter = {
            orderId
        };
        const cursor = await ordersCollection
            .find(filter)
            .project({ _id: 0 })
            .toArray();
        const order = cursor[0];

        if (!order) {
            res.statusCode = 404;
            res.send('Order was not found');
        } else {
            res.statusCode = 200;
            res.send(order);
        }
    } catch (error) {
        res.statusCode = 500;
        res.send('Getting order failed');
        console.error('Getting order failed', error);
    }

}

module.exports = {
    getOrder
}
