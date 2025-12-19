
const shopDomain = process.env['SHOP_DOMAIN'] || '';
const apiKey = process.env['X-API-KEY-EXTERNAL'] || '';

if (!shopDomain) {
    console.error('SHOP_DOMAIN env should be set');
    throw new Error('SHOP_DOMAIN env should be set');
}

if (!apiKey) {
    console.error('X-API-KEY-EXTERNAL env should be set');
    throw new Error('X-API-KEY-EXTERNAL env should be set');
}

const getOrdersFetch = async (params) => {
    let resultsPage = 0;
    let response;
    let data;
    const orders = [];

    try {
        do {
            response = await fetch(`https://${shopDomain}/api/admin/v7/orders/orders/search`, {
                method: 'POST',
                body: JSON.stringify({
                    params:
                    {
                        resultsPage,
                        ...params
                    }
                }),
                headers: {
                    "X-API-KEY": apiKey,
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                }
            });
            data = await response.json();
            if (data?.resultsNumberPage) {
                orders.push(...data.Results);
            }
            resultsPage++;
        } while (resultsPage <= (data?.resultsNumberPage || 0));
    } catch (error) {
        console.error('Failed until getting orders from the shop')
    }

    return orders;
}

module.exports = {
    getOrdersFetch
}
