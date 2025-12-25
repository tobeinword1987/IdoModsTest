const { ordersCollection } = require('../../db/getCollection')

const getOrder = async (req, res) => {

    const orderId = req.params.orderId;

    try {

        const filter = {
            orderId
        };
        const orders = await ordersCollection
            .find(filter)
            .project({ _id: 0 })
            .toArray();
        const order = orders[0];

        if (!order) {
            res.statusCode = 404;
            res.send({
                message: 'Order was not found'
            });
        } else {
            res.statusCode = 200;
            res.send(order);
        }
    } catch (error) {
        res.statusCode = 500;
        res.send({
            message: 'Getting order failed'
        });
        console.error('Getting order failed', error);
    }

}

module.exports = {
    getOrder
}
