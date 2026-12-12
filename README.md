# BMI Calculator

**Name:** Anas Boranbayev  
**Group:** SE-2511  

## Objective
Build a modular Node.js and Express web service that handles `GET` and `POST` routing, validates height and weight inputs, calculates BMI, and displays color-coded results on a styled web page.

## Run Locally
```bash
npm install
npm start
```
Open `http://localhost:3000`.

---

## Steps & Screenshots

### Step 1: Project Initialization
Initialized the project with `npm init -y`, enabled ES modules (`"type": "module"`), and installed Express (`npm install express`).

![Step 1](screenshots/step1.png)

### Step 2: Express Server Setup
Created `server.js` to configure Express, mount the router at `/`, and listen on port `3000`.

![Step 2](screenshots/step2.png)

### Step 3: Middleware & Request Parsing
Enabled `express.urlencoded({ extended: true })` for form submissions, `express.json()`, `express.static()` for `public/`, and a request-logging middleware in `routes/bmiRoutes.js`.

![Step 3](screenshots/step3.png)

### Step 4: BMI Endpoints & Server-Side Validation
Implemented `GET /` (serves `views/index.html` via `path.join(import.meta.dirname, ...)`) and `POST /calculate-bmi` using `parsePositiveNumber()` in `utils/bmi.js` to check that both values are finite positive numbers, returning HTTP `400` on invalid input.

![Step 4](screenshots/step4.png)

### Step 5: BMI Calculation & Result Classification
Implemented `calculateBmi()` and `classifyBmi()` in `utils/bmi.js` with continuous thresholds (`< 18.5`, `< 25`, `< 30`, `>= 30`) and rendered the formatted BMI value and category directly on the page.

![Step 5](screenshots/step5.png)

### Step 6: User Interface & Client-Side Validation
Styled a responsive Web 1.0 interface with color-coded result boxes (`public/style.css`) and added client-side validation (`public/validate.js`) to display an inline error for invalid inputs.

![Step 6](screenshots/step6.png)

---

## Summary & Final Reflection
Splitting the project into `server.js`, `routes/bmiRoutes.js`, `utils/bmi.js`, `views/`, and `public/` kept routing, middleware, and calculation logic clean and easy to maintain. Through this assignment, I practiced Express routing, built-in middleware parsing, portable ES module file paths (`import.meta.dirname`), and enforcing validation on both client and server sides.