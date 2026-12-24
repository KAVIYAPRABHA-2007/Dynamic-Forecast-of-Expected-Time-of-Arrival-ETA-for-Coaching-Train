const API_BASE_URL = "http://localhost:5000/api/trains";

async function searchTrain() {

    const trainNumber = document
        .getElementById("trainNumber")
        .value.trim();

    const resultBox = document.getElementById("trainResult");
    const message = document.getElementById("message");
    const button = document.getElementById("searchButton");

    if (!/^\d{5}$/.test(trainNumber)) {
        message.textContent = "Enter a valid 5-digit train number.";
        return;
    }

    button.disabled = true;
    message.textContent = "Fetching train status...";

    resultBox.innerHTML = "<p>Loading train information...</p>";

    try {

        const response = await fetch(
            `${API_BASE_URL}/details/${trainNumber}/live`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Train details unavailable"
            );
        }

        const train = result.data;

        // Display complete API response in browser console
        console.log("FULL TRAIN API DATA:", train);

        const route = Array.isArray(train.route)
            ? train.route
            : [];

        const nextHalt = train.nextHalt || {};

        const fields = [
            ["Train Number", train.trainNumber || trainNumber],
            ["Train Name", train.trainName],
            ["Current Station", train.currentStation],
            ["Next Station", train.nextStation || nextHalt.stationName],
            ["Current Speed",
                train.currentSpeed != null
                    ? `${train.currentSpeed} km/h`
                    : null
            ],
            ["Train Status", train.status],
            ["Delay Duration",
                train.delayMinutes != null
                    ? `${train.delayMinutes} minutes`
                    : null
            ],
            ["Scheduled ETA", train.scheduledETA],
            ["Predicted ETA", train.predictedETA],
            ["Delay Reason", train.delayReason]
        ];

        const cards = fields.map(([label, value]) => `
            <div class="info-card">
                <span>${escapeHTML(label)}</span>
                <strong>${escapeHTML(
                    value !== null && value !== undefined && value !== ""
                        ? String(value)
                        : "Not available"
                )}</strong>
            </div>
        `).join("");

        let routeHTML = "";

        if (route.length > 0) {

            routeHTML = `
                <div class="route-section">
                    <h3>Train Route Details</h3>

                    <div class="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Station</th>
                                    <th>Arrival Time</th>
                                    <th>Arrival Delay</th>
                                    <th>Platform</th>
                                </tr>
                            </thead>

                            <tbody>
                                ${route.map(station => `
                                    <tr>
                                        <td>${escapeHTML(
                                            station.stationName ||
                                            station.stationCode ||
                                            "Not available"
                                        )}</td>

                                        <td>${escapeHTML(
                                            station.actual_arrival_time ??
                                            "Not available"
                                        )}</td>

                                        <td>${escapeHTML(
                                            station.delay_in_arrival ??
                                            "Not available"
                                        )}</td>

                                        <td>${escapeHTML(
                                            station.platform ??
                                            "Not available"
                                        )}</td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        }

        resultBox.innerHTML = `
            <h3>${escapeHTML(
                train.trainName || "Train Details"
            )}</h3>

            <div class="train-grid">
                ${cards}
            </div>

            ${routeHTML}
        `;

        message.textContent = "Train status fetched successfully.";

    } catch (error) {

        console.error("Train API Error:", error);

        message.textContent = "Unable to fetch train details.";

        resultBox.innerHTML = `
            <p class="empty-message">
                ${escapeHTML(error.message)}
            </p>
        `;

    } finally {
        button.disabled = false;
    }
}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}