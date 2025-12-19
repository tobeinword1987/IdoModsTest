const path = require('path');
const { ordersCollection } = require('../../db/getCollection');
const { convertArrayToCsvFormat, writeToFile } = require('../../utils/helper');

const getOrders = async (req, res) => {

    const { minWorth, maxWorth } = req.query;

    const min = Number(minWorth);
    const max = Number(maxWorth);

    if ((minWorth && !min) || (maxWorth && !max)) {
        res.statusCode = 400;
        res.send('minWorth and max should be numbers greater than 0');
        return;
    }

    try {
        const costOfEachProductAgg = {
            $addFields: {
                totalCost: {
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
                totalCostValue: {
                    $sum: '$totalCost'
                }
            }
        };

        const matchConditionsAgg = {
            $match: {
                '$and': []
            }
        }

        const projectAgg = {
            $project: {
                totalCost: 0,
                totalCostValue: 0
            }
        }

        if (min) {
            matchConditionsAgg['$match']['$and'].push({
                totalCostValue: {
                    $gte: min
                }
            });
        }

        if (max) {
            matchConditionsAgg['$match']['$and'].push({
                totalCostValue: {
                    $lte: max
                }
            });
        }

        const agg = [costOfEachProductAgg, totalCostValueAgg]

        if (min || max) {
            agg.push(matchConditionsAgg);
        }

        agg.push(projectAgg);

        const cursor = ordersCollection.aggregate(agg);
        const orders = await cursor.toArray();

        if (!orders) {
            res.statusCode = 404;
            res.send('Order was not found');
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
            res.send(orders);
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
