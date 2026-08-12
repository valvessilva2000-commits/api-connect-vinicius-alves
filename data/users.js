const users = [];
let currentId = 1;

const generateId = () => {
    return currentId++;
};

module.exports = {
    users,
    generateId
};