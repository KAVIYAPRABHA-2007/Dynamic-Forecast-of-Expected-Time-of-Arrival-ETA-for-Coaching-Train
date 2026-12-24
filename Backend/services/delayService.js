function calculateDelay(scheduledMinutes, actualMinutes) {

    if (
        scheduledMinutes == null ||
        actualMinutes == null
    ) {
        return {
            delayMinutes: null,
            status: "Data unavailable"
        };
    }

    const delayMinutes = actualMinutes - scheduledMinutes;

    let status;

    if (delayMinutes > 0) {
        status = "Delayed";
    } else if (delayMinutes < 0) {
        status = "Early";
    } else {
        status = "On Time";
    }

    return {
        delayMinutes,
        status
    };
}

module.exports = {
    calculateDelay
};