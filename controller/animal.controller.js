const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-sytem");

const getAllAnimals = (req, res) => {
  try {
    const fileData = read_file("animal.json");
    res.status(200).json(fileData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addAnimal = (req, res) => {
  try {
    const { title, desc } = req.body;
    const fileData = read_file("animal.json");

    fileData.push({
      id: v4(),
      title,
      desc,
    });

    write_file("animal.json", fileData);
    res.status(201).json({
      message: "Added new Animal",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getOneAnimal = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("animal.json");

    const foundedAnimal = fileData.find((item) => item.id === id);

    if (!foundedAnimal) {
      return res.status(404).json({
        message: "Animal not found",
      });
    }

    res.status(201).json(foundedAnimal);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateAnimal = (req, res) => {
  try {
    const { id } = req.params;
    const { title, desc } = req.body;
    const fileData = read_file("animal.json");

    const foundedAnimal = fileData.find((item) => item.id === id);

    if (!foundedAnimal) {
      return res.status(404).json({
        message: "Animal not found",
      });
    }

    fileData.forEach((item) => {
      if (item.id === id) {
        item.title = title ? title : item.title;
        item.desc = desc ? desc : item.desc;
      }
    });

    write_file("animal.json", fileData);
    res.status(201).json({
      message: "Updated Animal",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteAnimal = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("animal.json");

    const foundedAnimal = fileData.find((item) => item.id === id);

    if (!foundedAnimal) {
      return res.status(404).json({
        message: "Animal not found",
      });
    }

    fileData.forEach((item, index) => {
      if (item.id === id) {
        fileData.splice(index, 1);
      }
    });

    write_file("animal.json", fileData);
    res.status(201).json({
      message: "Deleted Animal",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllAnimals,
  addAnimal,
  getOneAnimal,
  updateAnimal,
  deleteAnimal,
};
