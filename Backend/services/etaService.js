function predictETA(
    scheduledETAMinutes,
    delayMinutes
) {
    if (
        scheduledETAMinutes == null ||
        delayMinutes == null
    ) {
        return {
            predictedETA: null,
            status: "Insufficient data"
        };
    }

    const predictedMinutes =
        scheduledETAMinutes + delayMinutes;

    const hours = Math.floor(predictedMinutes / 60);
    const minutes = predictedMinutes % 60;

    return {
        predictedETA:
            `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`,

        predictedETAMinutes: predictedMinutes,

        status: "Prediction calculated"
    };
}

module.exports = {
    predictETA
};