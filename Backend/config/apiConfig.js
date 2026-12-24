require("dotenv").config();

const apiConfig = {
    baseURL: "https://api.railradar.in/v1",
    apiKey: process.env.RAILRADAR_API_KEY
};

module.exports = apiConfig;