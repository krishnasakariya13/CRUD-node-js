const express = require("express");
const taskroutes = require("./routes/taskroutes");
const errorhandler = require("./middleware/errorhandler");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/", (req, res) => res.send("task api (mysql) running"));

app.use("/tasks", taskroutes);

app.use(errorhandler);

app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
})