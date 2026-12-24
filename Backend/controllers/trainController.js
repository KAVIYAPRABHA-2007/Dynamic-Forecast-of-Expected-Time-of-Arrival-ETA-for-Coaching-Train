const railRadarService = require("../services/railRadarService");
const { buildPrediction } = require("../services/predictionService");

async function getTrainStatus(req, res) {
    try {
        const { trainNumber } = req.params;
        const { date } = req.query;

        // Validate train number
        if (!/^\d{5}$/.test(trainNumber)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 5-digit train number."
            });
        }

        // Fetch live train status
        const result = await railRadarService.getLiveTrainStatus(
            trainNumber,
            date
        );

        const data = result?.data?.data || result?.data;

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Train data unavailable."
            });
        }

        // Extract train information
        const trainInfo = {
            trainNumber: String(data.trainNumber || trainNumber),
            trainName: data.trainName || null,
            currentStation:
                data.currentLocation?.stationName || null,
            nextStation:
                data.nextHalt?.stationName || null,
            currentSpeed:
                data.currentLocation?.speedKmh ?? null
        };

        const route = Array.isArray(data.route)
            ? data.route
            : [];

        console.log("Prediction input:", {
            train: trainInfo,
            delayMinutes: data.delayMinutes,
            currentSequence: data.currentLocation?.sequence,
            routeLength: route.length
        });

        // Build ETA prediction
        const prediction = buildPrediction({
            train: trainInfo,
            delayMinutes: data.delayMinutes,
            currentSpeed: trainInfo.currentSpeed,
            route,
            currentSequence: data.currentLocation?.sequence
        });

        return res.status(200).json({
            success: true,
            message: "Train status fetched successfully.",

            data: {
                ...trainInfo,
                status: data.status || null,
                isLive: data.isLive ?? false,
                trackingMode: data.trackingMode || null,
                currentLocation: data.currentLocation || null,
                delayMinutes: data.delayMinutes ?? null,
                previousHalt: data.previousHalt || null,
                nextHalt: data.nextHalt || null,
                lastUpdatedAt: data.lastUpdatedAt || null,
                route,
                prediction
            },

            meta: result.meta || null
        });

    } catch (error) {
        console.error("Train Controller Error:", error);

        return res.status(502).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = { getTrainStatus };