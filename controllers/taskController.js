export const getTasks = async (req, res) => {
    res.status(200).json({ message: 'Tasks retrieved successfully' });
};

export const createTask = async (req, res) => {
    res.status(201).json({ message: 'Task created successfully' });
};

export const updateTask = async (req, res) => {
    res.status(200).json({ message: 'Task updated successfully' });
};

export const deleteTask = async (req, res) => {
    res.status(200).json({ message: 'Task deleted successfully' });
};
