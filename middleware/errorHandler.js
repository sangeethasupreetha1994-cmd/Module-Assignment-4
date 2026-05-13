const errorHandler = (err, req, res, next) => {

    console.log(err.stack);

    return res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = errorHandler;