let posts = [
    { id: 1, title: 'Post One' },
    { id: 2, title: 'Post Two' },
    { id: 3, title: 'Post Three' }
];

// @desc   Get all posts
// @route  GET /api/posts
export const getPosts = (req, res, next) => {
    res.status(200).json(posts);
};

// @desc   Get single post
// @route  GET /api/posts/:id
export const getPost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id);

    if (!post) {
        const error = new Error(`A post with id of ${id} was not found`);
        error.status = 404;
        return next(error);
    }

    res.status(200).json(post);
};

// @desc   Create new post
// @route  POST /api/posts
export const createPost = (req, res, next) => {
    const title = req.body?.title;

    if (!title) {
        const error = new Error('Please include a title');
        error.status = 400;
        return next(error);
    }

    const newPost = {
        id: posts.length > 0 ? posts[posts.length - 1].id + 1 : 1,
        title: title
    };

    posts.push(newPost);
    res.status(201).json(newPost);
};

// @desc   Update post
// @route  PUT /api/posts/:id
export const updatePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id);

    if (!post) {
        const error = new Error(`A post with id of ${id} was not found`);
        error.status = 404;
        return next(error);
    }

    if (!req.body?.title) {
        const error = new Error('Please include a title');
        error.status = 400;
        return next(error);
    }

    post.title = req.body.title;
    res.status(200).json(post);
};

// @desc   Delete post
// @route  DELETE /api/posts/:id
export const deletePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id);

    if (!post) {
        const error = new Error(`A post with id of ${id} was not found`);
        error.status = 404;
        return next(error);
    }

    posts = posts.filter((post) => post.id !== id);
    res.status(200).json({ message: `Post ${id} deleted`, posts });
};