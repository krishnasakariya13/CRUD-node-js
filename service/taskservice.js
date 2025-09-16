const { v4: uuidv4 } = require("uuid");
const { readTasks, writeTasks } = require("../utils/filedb");

async function addtasks(title, description) {
    const tasks = await readTasks();
    const newTask = {
        id: uuidv4(),
        title,
        description: description || "",
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    await writeTasks(tasks);
    return newTask;
}

async function getAllTasks(completed) {
    const tasks = await readTasks();
    let filteredTasks = tasks;

    if (completed !== undefined) {
        const isCompleted = completed === "true";
        filteredTasks = tasks.filter(task => task.completed === isCompleted);
    }

    return filteredTasks.map(task => ({
        ...task,
        statusMessage: task.completed ? "task is completed" : "task still is pending"
    }));
}


async function getTaskById(id) {
    const tasks = await readTasks();
    return tasks.find(task => task.id === id);
}


async function updateTask(id, title, description) {
    const tasks = await readTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    if (title !== undefined) tasks[index].title = title;
    if (description !== undefined) tasks[index].description = description;
    tasks[index].updatedAt = new Date().toISOString();

    await writeTasks(tasks);
    return tasks[index];
}

async function deleteTask(id) {
    const tasks = await readTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    const [deleted] = tasks.splice(index, 1);
    await writeTasks(tasks);
    return deleted;
}

async function markTaskCompleted(id) {
    const tasks = await readTasks();
    const task = tasks.find(t => t.id === id);
    if (!task) return null;

    task.completed = true;
    task.updatedAt = new Date().toISOString();
    await writeTasks(tasks);
    return task;
}

module.exports = {
    addtasks,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    markTaskCompleted
};