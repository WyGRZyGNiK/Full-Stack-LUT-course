import express from 'express';
import posts from './routes/posts.js';
import logger from './middleware/logger.js';
import errorHandler from './middleware/error.js';

const PORT = 8000;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(logger);
app.use('/api/posts', posts);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});