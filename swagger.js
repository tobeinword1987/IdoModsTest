const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'My API',
        description: 'Description'
    },
    host: 'localhost:8000',
    securityDefinitions: {
        apiKeyAuth: {
            type: 'apiKey',
            in: 'header',
            name: 'x-api-key',
            description: 'Secure API'
        }
    }
};

const outputFile = './swagger-output.json';
const routesApi = ['./src/app.js'];

swaggerAutogen(outputFile, routesApi, doc);
