const path = require('path');
const { ordersCollection } = require('../../db/getCollection');
const { convertArrayToCsvFormat, writeToFile } = require('../../utils/helper');

const getOrders = async (req, res) => {

    const { minWorth, maxWorth } = req.query;

    const min = Number(minWorth);
    const max = Number(maxWorth);

    if ((minWorth && !min) || (maxWorth && !max)) {
        res.statusCode = 400;
        res.send('minWorth and maxWorth should be numbers greater than 0');
        return;
    }

    try {
        const costOfEachProductAgg = {
            $addFields: {
                totalProductPrice: {
                    $map: {
                        input: '$orderDetails.productsResults',
                        as: 'product',
                        in: {
                            $multiply: [
                                '$$product.productOrderPrice', '$$product.productQuantity'
                            ]
                        }
                    }
                }
            }
        };

        const totalCostValueAgg = {
            $addFields: {
                totalOrderPrice: {
                    $sum: '$totalProductPrice'
                }
            }
        };

        const projectAgg = {
            $project: {
                totalProductPrice: 0,
                totalOrderPrice: 0
            }
        }

        const agg = [costOfEachProductAgg, totalCostValueAgg]

        const conditions = [];
        if (min || max) {
            if (min) {
                conditions.push({
                    totalOrderPrice: {
                        $gte: min
                    }
                });
            }

            if (max) {
                conditions.push({
                    totalOrderPrice: {
                        $lte: max
                    }
                });
            }

            const matchConditionsAgg = {
                $match: {
                    '$and': conditions
                }
            }

            agg.push(matchConditionsAgg);
        }

        agg.push(projectAgg);

        const cursor = ordersCollection.aggregate(agg);
        const orders = await cursor.toArray();

        if (!orders) {
            res.statusCode = 404;
            res.send({
                message: 'Orders were not found'
            });
        } else {
            const productsArrayData = [];
            const header = ['orderId', 'productId', 'productName', 'productQuantity', 'productOrderPrice', 'totalPrice'];
            orders.forEach(order => {
                order.orderDetails.productsResults.forEach(product => {
                    productsArrayData.push([order.orderId, product.productId, product.productName, product.productQuantity, product.productOrderPrice, product.productQuantity * product.productOrderPrice])
                })
            })
            const csvFormatData = convertArrayToCsvFormat(header, productsArrayData, ',');
            const filePath = path.join(process.cwd(), 'src/reports', 'report.csv')
            writeToFile(filePath, csvFormatData);
            res.statusCode = 200;
            res.sendFile(filePath, (err) => {
                if (err) {
                    console.error('Error sending report with orders:', err);
                    res.status(500).send('Error sending report with orders:');
                } else {
                    console.log('Sent:', 'report.csv');
                }
            });
        }
    } catch (error) {
        res.statusCode = 500;
        res.send('Getting orders failed');
        console.error('Getting orders failed', error);
    }

}

module.exports = {
    getOrders
}
