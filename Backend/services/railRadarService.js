const axios = require("axios");
const apiConfig = require("../config/apiConfig");

async function getLiveTrainStatus(trainNumber, date) {
    if (!apiConfig.apiKey) {
        throw new Error(
            "RailRadar API key is missing. Check your .env file."
        );
    }

    try {
        const response = await axios.get(
            `${apiConfig.baseURL}/trains/${trainNumber}/live`,
            {
                headers: {
                    "Authorization": `Bearer ${apiConfig.apiKey}`
                },

                params: date ? { date } : {},

                timeout: 15000
            }
        );

        return response.data;

    } catch (error) {
        if (error.response) {
            console.error(
                "RailRadar Status:",
                error.response.status
            );

            console.error(
                "RailRadar Response:",
                error.response.data
            );

            throw new Error(
                `RailRadar API error: ${error.response.status} - ${
                    error.response.data?.error?.message ||
                    "Request failed"
                }`
            );
        }

        throw new Error(error.message);
    }
}

module.exports = {
    getLiveTrainStatus
};