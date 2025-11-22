export const validateBoardName = (name: string): boolean => {
    if (!name.trim()) {
        return false; // Name cannot be empty
    }
    if (name.length < 3 || name.length > 50) {
        return false; // Name must be between 3 and 50 characters
    }
    return true; // Valid name
};

export const validateTaskTitle = (title: string): boolean => {
    if (!title.trim()) {
        return false; // Title cannot be empty
    }
    if (title.length < 3 || title.length > 100) {
        return false; // Title must be between 3 and 100 characters
    }
    return true; // Valid title
};

export const validateTaskDescription = (description: string): boolean => {
    if (description.length > 500) {
        return false; // Description must not exceed 500 characters
    }
    return true; // Valid description
};