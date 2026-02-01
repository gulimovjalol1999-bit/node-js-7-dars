const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-sytem");

const getAllUsers = (req, res) => {
  try {
    const fileData = read_file("user.json");
    res.status(200).json(fileData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addUser = (req, res) => {
  try {
    const { username, email } = req.body;
    const fileData = read_file("user.json");

    fileData.push({
      id: v4(),
      username,
      email,
    });

    write_file("user.json", fileData);
    res.status(201).json({
      message: "Added new user",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getOneUser = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("user.json");

    const foundedUser = fileData.find((item) => item.id === id);

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(201).json(foundedUser);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateUser = (req, res) => {
  try {
    const { id } = req.params;
    const { title, desc } = req.body;
    const fileData = read_file("user.json");

    const foundedUser = fileData.find((item) => item.id === id);

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    fileData.forEach((item) => {
      if (item.id === id) {
        item.username = username ? username : item.username
        item.email = email ? email : item.email;
      }
    });

    write_file("user.json", fileData);
    res.status(201).json({
      message: "Updated user",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteUser = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("user.json");

    const foundedUser = fileData.find((item) => item.id === id);

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    fileData.forEach((item, index) => {
      if (item.id === id) {
        fileData.splice(index, 1);
      }
    });

    write_file("user.json", fileData);
    res.status(201).json({
      message: "Deleted user",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllUsers,
  addUser,
  getOneUser,
  updateUser,
  deleteUser,
};
