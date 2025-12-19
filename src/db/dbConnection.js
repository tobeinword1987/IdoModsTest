const config = require('../../config');

const MongoClient = require('mongodb').MongoClient;

const  dbClient = new MongoClient(config.dbUrl, { useNewUrlParser: true });

const connectDbClient = async () => {
    try {
        await dbClient.connect();
        return dbClient;
    } catch (err) {
        console.error('Connection failed');
        throw err;
    }
}

module.exports = {
    dbClient,
    connectDbClient
}
