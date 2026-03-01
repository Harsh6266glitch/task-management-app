import { tasks } from '../models/taskModel.js';

export const getTasks = (req, res, next) => {
    try {
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

export const createTask = (req, res, next) => {
    try {
        const { title } = req.body;

        if (!title) {
            res.status(400);
            throw new Error('Please provide a title for the task');
        }

        const newTask = {
            id: Date.now().toString(),
            title,
            completed: false
        };

        tasks.push(newTask);
        res.status(201).json(newTask);
    } catch (error) {
        next(error);
    }
};

export const updateTask = (req, res, next) => {
    try {
        const taskIndex = tasks.findIndex(t => t.id === req.params.id);

        if (taskIndex === -1) {
            res.status(404);
            throw new Error('Task not found');
        }

        const { title, completed } = req.body;

        tasks[taskIndex] = {
            ...tasks[taskIndex],
            title: title !== undefined ? title : tasks[taskIndex].title,
            completed: completed !== undefined ? completed : tasks[taskIndex].completed
        };

        res.status(200).json(tasks[taskIndex]);
    } catch (error) {
        next(error);
    }
};

export const deleteTask = (req, res, next) => {
    try {
        const taskIndex = tasks.findIndex(t => t.id === req.params.id);

        if (taskIndex === -1) {
            res.status(404);
            throw new Error('Task not found');
        }

        const deletedTask = tasks[taskIndex];
        tasks.splice(taskIndex, 1);

        res.status(200).json({ message: 'Task removed', id: req.params.id });
    } catch (error) {
        next(error);
    }
};
