require("dotenv").config();

const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const { EJSON } = mongoose.mongo.BSON;

async function backupDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("Connected to MongoDB!");

        const db = mongoose.connection.db;

        const timestamp = new Date()
            .toISOString()
            .replace(/[:.]/g, "-");

        const backupFolder = path.join(
            __dirname,
            "..",
            "..",
            "StayNest_DB_Backup",
            timestamp
        );

        fs.mkdirSync(backupFolder, {
            recursive: true
        });

        const collections = await db.listCollections({
            type: "collection"
        }).toArray();

        for (const collection of collections) {

            const collectionName = collection.name;

            const documents = await db
                .collection(collectionName)
                .find({})
                .toArray();

            const filePath = path.join(
                backupFolder,
                `${collectionName}.json`
            );

            fs.writeFileSync(
                filePath,
                EJSON.stringify(documents, null, 2, {
                    relaxed: false
                })
            );

            console.log(
                `${collectionName}: ${documents.length} records backed up`
            );
        }

        console.log("Database backup completed!");
        console.log("Backup location:", backupFolder);

    } catch (err) {

        console.error("Backup failed:", err.message);
        process.exitCode = 1;

    } finally {

        await mongoose.disconnect();
    }
}

backupDatabase();