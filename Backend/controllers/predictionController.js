const { buildPrediction } = require("../services/predictionService");

function getPrediction(req, res) {
    try {
        const {
            trainNumber,
            trainName,
            currentStation,
            nextStation,
            currentSpeed,
            scheduledArrivalMinutes,
            actualArrivalMinutes,
            delayReason
        } = req.body;

        if (!trainNumber || !/^\d{5}$/.test(trainNumber)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 5-digit train number."
            });
        }

        const prediction = buildPrediction(
            {
                trainNumber,
                trainName,
                currentStation,
                nextStation,
                currentSpeed
            },
            scheduledArrivalMinutes,
            actualArrivalMinutes,
            delayReason
        );

        return res.status(200).json(prediction);

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = { getPrediction };