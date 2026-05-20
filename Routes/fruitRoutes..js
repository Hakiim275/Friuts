const express = require("express");

const router = express.Router();

const {
    createFruit,
    getFruits,
    getSingleFruit,
    updateFruit,
    deleteFruit
} = require("../Controller/fruitController");

router.post("/", createFruit);

router.get("/", getFruits);

router.get("/:id", getSingleFruit);

router.put("/:id", updateFruit);

router.delete("/:id", deleteFruit);

module.exports = router;