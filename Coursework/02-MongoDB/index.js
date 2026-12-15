import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;

if (!uri){
    console.error('Error: MONGO_URI is missing. Check .env file.');
    process.exit(1);
}

const client = new MongoClient(uri);

async function run(){
    try{
        await client.connect();
        await client.db('admin').command({ping:1});
        console.log('Successfully connected');
    } catch (error){
        console.error('Connection failed:', error.message);
    } finally {
        await client.close();
        console.log('Connection closed');
    }
}

run();