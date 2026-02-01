const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-sytem");

const getAllFruits = (req, res) => {
  try {
    const fileData = read_file("fruit.json");
    res.status(200).json(fileData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addFruits = (req, res) => {
  try {
    const { title, desc } = req.body;
    const fileData = read_file("fruit.json");

    fileData.push({
      id: v4(),
      title,
      desc,
    });

    write_file("fruit.json", fileData);
    res.status(201).json({
      message: "Add new fruit",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getOneFruits = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("fruit.json");

    const foundedFruit = fileData.find((item) => item.id === id);

    if (!foundedFruit) {
      return res.status(404).json({
        message: "Fruit not found",
      });
    }

    res.status(201).json(foundedFruit);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateFruits = (req, res) => {
  try {
    const { id } = req.params;
    const { title, desc } = req.body;
    const fileData = read_file("fruit.json");

    const foundedFruit = fileData.find((item) => item.id === id);

    if (!foundedFruit) {
      res.status(404).json({
        message: "Fruit not found",
      });
    }

    fileData.forEach((item) => {
      if (item.id === id) {
        item.title = title ? title : item.title;
        item.desc = desc ? desc : item.desc;
      }
    });

    write_file("fruit.json", fileData);
    res.status(201).json({
      message: "Updated fruit",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteFruits = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("fruit.json");

    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    fileData.forEach((item, index) => {
      if (item.id === id) {
        fileData.splice(index, 1);
      }
    });

    write_file("fruit.json", fileData);
    res.status(201).json({
      message: "Fruit deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllFruits,
  addFruits,
  getOneFruits,
  updateFruits,
  deleteFruits,
};
