const getRecommendations = async (req, res) => {

    try {

        // Dummy recommendation logic

        const recommendations = [
            "Laptop",
            "Smartphone",
            "Headphones"
        ];

        res.status(200).json({
            message: "Recommended Products",
            recommendations
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getRecommendations
};