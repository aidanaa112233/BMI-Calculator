const express = require("express");
const path = require("path");

const router = express.Router();

router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

router.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
        req.body.weight === undefined ||
        req.body.weight.trim() === "" ||
        req.body.height === undefined ||
        req.body.height.trim() === "" ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h2>Please enter valid positive numbers.</h2>
            <a href="/">Go back</a>
        `);
    }

    const bmi = weight / (height * height);

    let category;
    let color;

    if (bmi < 18.5) {
        category = "Underweight";
        color = "underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
        color = "normal";
    } else if (bmi < 30) {
        category = "Overweight";
        color = "overweight";
    } else {
        category = "Obese";
        color = "obese";
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <main class="container">
                <section class="calculator">
                    <h1>Your BMI Result</h1>

                    <div class="result ${color}">
                        <p>Your BMI: <strong>${bmi.toFixed(1)}</strong></p>
                        <p>Category: <strong>${category}</strong></p>
                    </div>

                    <a class="back" href="/">Calculate again</a>
                </section>
            </main>
        </body>
        </html>
    `);
});

module.exports = router;
