const express = require('express');

const router = express.Router();

// //controllers
// const postController = require('../controllers/posts.controllers');
// router.get('/', postController.getAllPosts);

// //2.6
// router.get('/:userId', postController.getSingleUser);

routes
router.get('/', (req, res) => {
    res.send('Fetching all blog posts from the modular');
});

router.post('/', (req, res) => {
    res.send('Creating a new blog post...');
});

module.exports = router;