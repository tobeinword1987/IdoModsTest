require('dotenv').config();
const express = require('express');
const routes = require('./routes/routes');
const { connectDbClient } = require('./db/dbConnection');
const { addNewOrders } = require('./controllers/orders/addNewOrders');
const { fillDb } = require('./controllers/orders/fillDb');
const { updateOrders } = require('./controllers/orders/updateOrders');

const timeDelay = process.env['TIME_DELAY_MS'] || 60000;

if (!timeDelay) {
    console.error('TIME_DELAY_MS env should be set');
    throw new Error('TIME_DELAY_MS env should be set');
}

const app = express();
const port = 3000;

app.use('/', routes);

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
