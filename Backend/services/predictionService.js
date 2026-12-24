function buildPrediction({
    train,
    delayMinutes,
    currentSpeed,
    route = [],
    currentSequence
}) {
    try {
        if (!train || !train.trainNumber) {
            return {
                success: false,
                message: "Train data unavailable"
            };
        }

        const nextStop = route.find(
            station =>
                station.sequence > currentSequence &&
                station.isHalt === true
        );

        if (!nextStop || !nextStop.scheduledArrival) {
            return {
                success: false,
                message: "Next station ETA unavailable"
            };
        }

        const scheduledDate = new Date(
            nextStop.scheduledArrival
        );

        const delay = Number(
            nextStop.delayArrival ?? delayMinutes ?? 0
        );

        if (
            !Number.isFinite(scheduledDate.getTime()) ||
            !Number.isFinite(delay)
        ) {
            return {
                success: false,
                message: "Valid ETA data unavailable"
            };
        }

        const predictedDate = new Date(
            scheduledDate.getTime() + delay * 60000
        );

        return {
            success: true,
            trainNumber: train.trainNumber,
            trainName: train.trainName,
            currentStation: train.currentStation,
            nextStation: nextStop.stationName,
            currentSpeed: currentSpeed ?? null,
            scheduledETA: scheduledDate.toLocaleTimeString(
                "en-IN",
                { hour: "2-digit", minute: "2-digit", hour12: false }
            ),
            predictedETA: predictedDate.toLocaleTimeString(
                "en-IN",
                { hour: "2-digit", minute: "2-digit", hour12: false }
            ),
            delayMinutes: delay,
            delayReason: "Verified delay reason unavailable",
            predictionSource: "RailRadar route data"
        };

    } catch (error) {
        return {
            success: false,
            message: error.message
        };
    }
}

module.exports = { buildPrediction };