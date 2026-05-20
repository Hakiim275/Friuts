const Fruit = require("../Model/fruit model");

// CREATE FRUIT
exports.createFruit = async (req, res) => {
    try {
        const fruit = await Fruit.create(req.body);

        res.status(201).json({
            success: true,
            message: "Fruit created successfully",
            data: fruit
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL FRUITS
exports.getFruits = async (req, res) => {
    try {
        const fruits = await Fruit.find();

        res.status(200).json({
            success: true,
            count: fruits.length,
            data: fruits
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE FRUIT
exports.getSingleFruit = async (req, res) => {
    try {
        const fruit = await Fruit.findById(req.params.id);

        if (!fruit) {
            return res.status(404).json({
                success: false,
                message: "Fruit not found"
            });
        }

        res.status(200).json({
            success: true,
            data: fruit
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE FRUIT
exports.updateFruit = async (req, res) => {
    try {
        const fruit = await Fruit.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!fruit) {
            return res.status(404).json({
                success: false,
                message: "Fruit not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Fruit updated successfully",
            data: fruit
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE FRUIT
exports.deleteFruit = async (req, res) => {
    try {
        const fruit = await Fruit.findByIdAndDelete(req.params.id);

        if (!fruit) {
            return res.status(404).json({
                success: false,
                message: "Fruit not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Fruit deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};