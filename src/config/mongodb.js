import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();
//const url1 = "mongodb://localhost:27017";
// If the above url gives error (error may be caused due to IPv4/IPv6 configuration conflict), then try the url given below
 const url = process.env.DB_URL;
console.log("URL: "+url);
 let client;
//  export const connectToMongoDB = ()=>{
//      MongoClient.connect(process.env.DB_URL)
//         .then(clientInstance=>{
//             client = clientInstance;
//             console.log("Mongodb is connected");
//             createCounter(client.db());
//             createIndexes(client.db());
//         })
//         .catch(err=>{
//             console.log(err);
//         })
// }
export const connectToMongoDB = () => {
    return MongoClient.connect(process.env.DB_URL)
        .then(clientInstance => {
            client = clientInstance;
            console.log("Mongodb is connected");
            createCounter(client.db());
            createIndexes(client.db());
        })
        .catch(err => {
            console.log(err);
            throw err; // propagate error
        });
}
export const getDB = () => {
    return client.db();
}

const createCounter = async(db) => {
    const existingCounter = await db.collection('counters').findOne({ _id: 'cart' });
    if (!existingCounter) {
        await db.collection('counters').insertOne({ _id: 'cart', value: 0 });
    }
}

const createIndexes = async (db) => {
    try{
        await db.collection('products').createIndex({price: 1});
        await db.collection('products').createIndex({name:1,category:-1});
        await db.collection('products').createIndex({desc: "text"});
    }catch(err){
        console.log(err);
    }
    console.log("Indexes are created");
}


