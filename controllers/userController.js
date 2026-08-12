const { users, generateId } = require('../data/users');

const createUser = (req, res) => {
    const { name, email, role } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "Bad Request",
            message: "Falha na validação: Os campos 'name' e 'email' são obrigatórios para o cadastro."
        });
    }

    const newUser = {
        id: generateId(),
        name,
        email,
        role: role || 'user'
    };

    users.push(newUser);
    return res.status(201).json({ data: newUser });
};

const listUsers = (req, res) => {
    return res.status(200).json(users);
};

const getUserById = (req, res) => {
    const idParam = parseInt(req.params.id, 10);
    const user = users.find(u => u.id === idParam);

    if (!user) {
        return res.status(404).json({ 
            erro: "Not Found",
            mensagem: `Usuário com ID ${idParam} não localizado na base de dados.`
        });
    }
    return res.status(200).json(user);
};

const updateUser = (req, res) => {
    const idParam = parseInt(req.params.id, 10);
    const userIndex = users.findIndex(u => u.id === idParam);

    if (userIndex === -1) {
        return res.status(404).json({ 
            erro: "Not Found",
            mensagem: `Falha na atualização. Usuário com ID ${idParam} não encontrado.`
        });
    }

    const { name, email, role } = req.body;
    const updatedUser = {
        ...users[userIndex],
        name: name !== undefined ? name : users[userIndex].name,
        email: email !== undefined ? email : users[userIndex].email,
        role: role !== undefined ? role : users[userIndex].role
    };

    users[userIndex] = updatedUser;
    return res.status(200).json(updatedUser);
};

const deleteUser = (req, res) => {
    const idParam = parseInt(req.params.id, 10);
    const userIndex = users.findIndex(u => u.id === idParam);

    if (userIndex === -1) {
        return res.status(404).json({ 
            erro: "Not Found",
            mensagem: `Falha na exclusão. Usuário com ID ${idParam} não encontrado.`
        });
    }

    users.splice(userIndex, 1);
    return res.status(200).json({
        sucesso: true,
        mensagem: `Usuário com ID ${idParam} foi removido com sucesso do sistema.`
    });
};

module.exports = {
    createUser,
    listUsers,
    getUserById,
    updateUser,
    deleteUser
};