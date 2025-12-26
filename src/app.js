require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger-output.json');
const routes = require('./routes/routes');
const { connectDbClient } = require('./db/dbConnection');
const { addNewOrders } = require('./controllers/orders/addNewOrders');
const { fillDb } = require('./controllers/orders/fillDb');
const { updateOrders } = require('./controllers/orders/updateOrders');

const timeDelay = Number(process.env['TIME_DELAY_MS']);
const apiKeyInt = process.env['X_API_KEY_INTERNAL'];
const shopDomain = process.env['SHOP_DOMAIN'] || '';
const apiKeyExt = process.env['X_API_KEY_EXTERNAL'] || '';

if (!timeDelay) {
    console.error('TIME_DELAY_MS env should be set');
    throw new Error('TIME_DELAY_MS env should be set');
}

if (!apiKeyInt) {
    console.error('X_API_KEY_INTERNAL env should be set');
    throw new Error('X_API_KEY_INTERNAL env should be set');
}

if (!shopDomain) {
    console.error('SHOP_DOMAIN env should be set');
    throw new Error('SHOP_DOMAIN env should be set');
}

if (!apiKeyExt) {
    console.error('X_API_KEY_EXTERNAL env should be set');
    throw new Error('X_API_KEY_EXTERNAL env should be set');
}

const app = express();
const port = 3000;

app.use('/', routes
    /*
        #swagger.security = [{
            "apiKeyAuth": []
        }]
    */
);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const run = async () => {
    await connectDbClient();

    console.log('Connection to DB was created')

    app.listen(port, async () => {
        console.log(`App listening on port ${port}`)
    });

    await fillDb();

    await updateOrders();

    await addNewOrders();

    setInterval(addNewOrders, timeDelay);
}

run();
