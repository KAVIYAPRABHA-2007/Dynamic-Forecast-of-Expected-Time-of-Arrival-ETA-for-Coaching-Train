function processTrainData(data) {
    return {
        trainNumber: data.trainNumber || null,
        trainName: data.trainName || null,

        currentStation:
            data.currentLocation?.stationName || null,

        currentSpeed:
            data.currentLocation?.speedKmh ?? null,

        nextStation:
            data.nextHalt?.stationName || null,

        previousStation:
            data.previousHalt?.stationName || null,

        delayMinutes:
            data.delayMinutes ?? null,

        isLive:
            data.isLive ?? false,

        lastUpdatedAt:
            data.lastUpdatedAt || null,

        route:
            Array.isArray(data.route) ? data.route : []
    };
}

module.exports = {
    processTrainData
};