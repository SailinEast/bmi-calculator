import express from "express"
import path from "path"
import { parsePositiveNumber, calculateBmi, classifyBmi } from "../utils/bmi.js"

const router = express.Router();

router.use((req, res, next) => {
	console.log(req.method, req.originalUrl);
	next();
});

router.get("/", (req, res) => {
	res.sendFile(path.join(import.meta.dirname, "..", "views", "index.html"));
});

router.post("/calculate-bmi", (req, res) => {
	const weight = parsePositiveNumber(req.body?.weight);
	const height = parsePositiveNumber(req.body?.height);

    if (weight == null || height == null) {
        return res.status(400).send(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Invalid Input</title>
    <link rel="stylesheet" href="/style.css" />
  </head>
  <body>
    <main class="card">
      <h1>Invalid Input</h1>
      <p class="error">Please enter valid positive numbers for both weight and height.</p>
      <a href="/" class="btn">Try Again</a>
    </main>
  </body>
  </html>
`);
  }

    const bmi = calculateBmi(weight, height);
    const category = classifyBmi(bmi);

	res.send(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BMI Result</title>
    <link rel="stylesheet" href="/style.css" />
  </head>
  <body>
    <main class="card">
      <h1>Your BMI Result</h1>
      <div class="result ${category.className}">
        <p class="bmi-value">${bmi.toFixed(2)}</p>
        <p class="bmi-category">${category.label}</p>
      </div>
      <a href="/" class="btn">Calculate Again</a>
    </main>
  </body>
  </html>
`);
});

export default router;