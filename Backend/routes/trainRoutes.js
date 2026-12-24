const express = require("express");
const router = express.Router();

const { getTrainStatus } = require("../controllers/trainController");
const trainDataService = require("../services/trainDataService");

// Get live train status
router.get("/details/:trainNumber/live", getTrainStatus);

// Get train from local dataset
router.get("/:trainNumber", (req, res) => {
    const train = trainDataService.getTrainByNumber(
        req.params.trainNumber
    );

    if (!train) {
        return res.status(404).json({
            success: false,
            message: "Train not found"
        });
    }

    res.json({
        success: true,
        data: train
    });
});

module.exports = router;