const getOrders = async (req, res) => {

    const orders = [];
    let response;
    let data;
    let counter = 0;

    try {

    } catch (error) {
        console.error('Failed until getting orders from the shop')
    }
    do {
        const orderIds = getNextElements(counter);
        response = await fetch(`https://zooart6.yourtechnicaldomain.com/api/admin/v7/orders/orders?ordersSerialNumbers=${orderIds}`, {
            method: "GET",
            headers: {
                "X-API-KEY": "ßYXBwbGljYXRpb24xNjpYeHI1K0MrNVRaOXBaY2lEcnpiQzBETUZROUxrRzFFYXZuMkx2L0RHRXZRdXNkcmF5R0Y3ZnhDMW1nejlmVmZP",
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        });
        data = await response.json();
        if (data?.Results) {
            orders.push(data.Results);
        }
        counter = counter + 100;
    } while (data?.Results?.length > 0);

    console.log(orders);


    console.log(response);
    res.statusCode = 200;
    res.send('List of orders')
}

const getNextElements = (currentNumber) => {
    let orderIds = [];
    for (let i = currentNumber + 1; i <= currentNumber + 100; i++) {
        orderIds.push(i);
    }
    return orderIds.join(',');
}

module.exports = getOrders;

/*
Results.orderSerialNumber
Results.orderDetails.orderChangeDate
Results.orderDetails.orderStatus
pResults.orderDetails.urchaseDate
*/
