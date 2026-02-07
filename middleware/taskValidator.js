const validateTask = (req, res, next) => {
    const { title, description, completed } = req.body;


    // title & description must be a string 
    if (title !== undefined && typeof title !== "string") {
        return res.status(400).json({
            success: false,
            message: "Title must be a string"
        });
    }

    if (description !== undefined && typeof description !== "string") {
        return res.status(400).json({
            success: false,
            message: "Description must be a string"
        });
    }


    // title & description required make sures that it should be value insted of empty

    if (!title || !description || !title.trim() || !description.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title and description are required"
        });
    }

    // completed must be boolean if provided not any other value 

    if (completed !== undefined && typeof completed !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "Completed must be a boolean value"
        });
    }

    next(); // go to controller if valid
};

module.exports = validateTask;
