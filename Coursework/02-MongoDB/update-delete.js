import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

async function run() {
    try{
        await client.connect();

        const db = client.db('blog');
        const posts = db.collection('posts');

        //updateOne()
        const updateOneRes = await posts.updateOne(
            { title: 'Post 1' },
            {
                $set: {
                    body: 'Update body of post1.',
                    category: 'Technology'
                }
            }
        );
        console.log('Modified single post count:', updateOneRes.modifiedCount);

        //updateMany()
        const incrementRes = await posts.updateMany(
            {},
            { $inc: {likes: 1}}
        );
        console.log('Incremented likes on posts count', incrementRes.modifiedCount);

        //upsert
        const upsertRes = await posts.updateOne(
            {title: 'Post 5'},
            {
                $set: {
                    title: 'Post 5',
                    body: 'Created automatically with upsert.',
                    category: 'News',
                    likes: 1,
                    date: new Date()
                }
            },
            {upsert: true}
        );
        console.log('Upserted document ID:', upsertRes.upsertedId);

        //deleteOne()
        const deleteRes = await posts.deleteOne({title: 'Post 2'});
        console.log('Deleted post count:', deleteRes.deletedCount);

        //Remaining posts
        const remainingPosts = await posts.find({}).toArray();
        console.log('\n--- Remaining posts in database ---');
        remainingPosts.forEach((post) => {
            console.log(`- ${post.title} | Category: ${post.category} | Likes: ${post.likes}`);
        });

    } catch (error){
        console.error('Database error:', error.message);
    } finally {
        await client.close();
    }
}

run();