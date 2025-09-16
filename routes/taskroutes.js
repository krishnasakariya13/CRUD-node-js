const express = require("express");
const router = express.Router();
const taskcontroller = require("../controllers/taskcontroller");

router.post("/", taskcontroller.addtasks);

router.get("/", taskcontroller.getAllTasks);

router.get("/:id", taskcontroller.getTaskById);

router.put("/:id", taskcontroller.updateTask);

router.delete("/:id", taskcontroller.deleteTask);

router.patch("/:id/completed", taskcontroller.markTaskcompleted);

module.exports = router;

