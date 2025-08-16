const User = require("../models/user");

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.getAllUsers();
        res.json(users);
    } catch (error) {
        console.error("❌ Error fetching users:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.createUser = async (req, res) => {
    try {
        await User.createUser(req.body);
        res.status(201).json({ message: "✅ User added successfully!" });
    } catch (error) {
        console.error("❌ Error adding user:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.updateUser = async (req, res) => {
    const { id } = req.params;
    try {
        await User.updateUser(id, req.body);
        res.json({ message: "✅ User updated successfully!" });
    } catch (error) {
        console.error("❌ Error updating user:", error);
        res.status(500).json({ message: "Server error!" });
    }
};

exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await User.deleteUser(id);
        res.json({ message: "✅User deleted successfully!" });
    } catch (error) {
        console.error("❌ Error deleting user:", error);
        res.status(500).json({ message: "Server error!" });
    }
};
