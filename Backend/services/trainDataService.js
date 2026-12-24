const fs = require("fs");
const path = require("path");

const trainDataPath = path.join(
    __dirname,
    "../data/trains.json"
);

function getAllTrains() {
    const fileData = fs.readFileSync(
        trainDataPath,
        "utf8"
    );

    const parsedData = JSON.parse(fileData);

    return parsedData.trains || [];
}

function getTrainByNumber(trainNumber) {
    const trains = getAllTrains();

    return trains.find(
        train => train.trainNumber === trainNumber
    ) || null;
}

module.exports = {
    getAllTrains,
    getTrainByNumber
};