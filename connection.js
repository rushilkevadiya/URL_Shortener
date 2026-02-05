const connectionMongo = require("mongoose");
async function connectToMongoDB(mongoURL) {
    try {
        await connectionMongo.connect(mongoURL);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
}

module.exports = { connectToMongoDB };