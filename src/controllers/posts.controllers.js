// controllers
const getAllPosts = (req, res) => {
    res.status(200).json({
        message: 'All Posts are fetched'
    });
};

//2.6
const getSingleUser = (req, res) => {
    const userId = req.params.userId;

    res.status(200).json({
        message: `You requested ID: ${userId}`
    });
};

module.exports = {
    getAllPosts,
    getSingleUser
};
