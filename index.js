const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 5555;

// Fetch data from all three external APIs in parallel
async function fetchData() {
	try {
		// Request cat fact, dog image, and random joke simultaneously
		const [catFact, dogFact, randomJoke] = await Promise.all([
			axios.get("https://catfact.ninja/fact"),
			axios.get("https://dog.ceo/api/breeds/image/random"),
			axios.get("https://official-joke-api.appspot.com/jokes/random"),
		]);

		// Return cleaned/structured response
		return {
			catFact: catFact.data.fact,
			dogImage: dogFact.data.message,
			joke: randomJoke.data.setup + " - " + randomJoke.data.punchline,
		};
	} catch (error) {
		// Handle API request failure
		return { error: "Failed to fetch data from APIs" };
	}
}

// Endpoint that returns combined API data
app.get("/data", async (req, res) => {
	const data = await fetchData();
	res.json(data);
});

// Endpoint to increase count in metrics
app.get("/addCount", async (req, res) => {
	const data = {
		method: req.method,
		message: "Increased count by 1.",
	};
	res.status(200).json(data);
});

// Start server
app.listen(PORT, () => {
	console.log(`
Server running on http://localhost:${PORT}

Run the following in a new terminal to hit the endpoints:

curl http://localhost:${PORT}/data
curl http://localhost:${PORT}/addCount
`);
});
