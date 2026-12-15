import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

async function run() {
    try{
        await client.connect();

        const db = client.db('blog');
        const posts = db.collection('posts');

        await posts.deleteMany({});

        //insertOne()
        const singlePost = {
            title: 'Post 1',
            body: 'Body of post 1.',
            category: 'News',
            likes: 1,
            tags: ['news', 'events'],
            date: new Date()
        };
        const insertOneRes = await posts.insertOne(singlePost);
        console.log('Inserted single post ID:', insertOneRes.insertedId);

        //insertMany()
        const multiplePosts = [
            {
                title: 'Post 2',
                body: 'Body of post 2.',
                category: 'Event',
                likes: 2,
                tags: ['event', 'tech'],
                date: new Date()
            },
            {
                title: 'Post 3',
                body: 'Body of post 3.',
                category: 'Tech',
                likes: 4,
                tags: ['coding', 'nodejs'],
                date: new Date()
            },
            {
                title: 'Post 4',
                body: 'Body of post 4.',
                category: 'News',
                likes: 5,
                tags: ['news', 'world'],
                date: new Date()
            }
        ];
        const insertManyRes = await posts.insertMany(multiplePosts);
        console.log('Inserted multiple posts count:', insertManyRes.insertedCount);

        //find()
        const techPosts = await posts.find({category: 'Tech'}).toArray();
        console.log('\n--- Posts in category "Tech" ---');
        console.log(techPosts);

        //Sorting
        const topTwoSorted = await posts.find({}).sort({title:-1}).limit(2).toArray();
        console.log('\n--- Top 2 posts sorted descending by title ---');
        console.log(topTwoSorted)

        //findOne()
        const popularPost = await posts.findOne({likes:{$gte:3}});
        console.log('\n--- First post with likes ≥ 3 ---');
        console.log(popularPost);

    } catch (error){
        console.error('Database error:', error.message);
    } finally {
        await client.close();
    }
}

run();