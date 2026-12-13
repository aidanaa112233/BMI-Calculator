const express = require("express");
const path = require("path");
const bmiRoutes = require("./routes/bmi");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", bmiRoutes);

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
