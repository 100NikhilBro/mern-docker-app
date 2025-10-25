const task = require('../models/task');

exports.createTask = async(req, res) => {
    try {

        const { title, description } = req.body;

        if (!title || !description) {
            return;
        }

        const newtask = new task({
            title: title,
            description: description
        })

        await task.save();

        return res.json("Task created");

    } catch (e) {

        return res.json(e);

    }
}


exports.getTask = async(req, res) => {
    try {

        const tasks = await task.find();
        if (tasks.length === 0) {
            return;
        }
        return res.json(tasks);

    } catch (e) {
        return res.json(e);
    }
}


exports.updateTask = async(req, res) => {
    try {
        const taskId = req.params.id;
        const { title, description } = req.body;

        if (!taskId) {
            return;
        }

        if (!title || !description) {
            return;
        }


        const updateTask = await task.findByIdAndUpdate(taskId, {
            title: title,
            description: description
        }, { new: true, runValidators: true })

        return res.json(updateTask);


    } catch (e) {
        return res.json(e);
    }
}


exports.deleteTask = async(req, res) => {
    try {

        const taskId = req.params.id;

        if (!taskId) {
            return
        }

        await task.findByIdAndDelete(taskId);

        return res.json("Deleted Succesfully");

    } catch (e) {

        return res.json(e);

    }
}