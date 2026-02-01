const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-sytem");

const getAllDrinks = (req, res) => {
  try {
    const fileData = read_file("drink.json");
    res.status(200).json(fileData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addDrink = (req, res) => {
  try {
    const { title, desc } = req.body;
    const fileData = read_file("drink.json");

    fileData.push({
      id: v4(),
      title,
      desc,
    });

    write_file("drink.json", fileData);
    res.status(201).json({
      message: "Added new Drink",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getOneDrink = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("drink.json");

    const foundedDrink = fileData.find((item) => item.id === id);

    if (!foundedDrink) {
      return res.status(404).json({
        message: "Drink not found",
      });
    }

    res.status(201).json(foundedDrink);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateDrink = (req, res) => {
  try {
    const { id } = req.params;
    const { title, desc } = req.body;
    const fileData = read_file("drink.json");

    const foundedDrink = fileData.find((item) => item.id === id);

    if (!foundedDrink) {
      return res.status(404).json({
        message: "Drink not found",
      });
    }

    fileData.forEach((item) => {
      if (item.id === id) {
        item.title = title ? title : item.title;
        item.desc = desc ? desc : item.desc;
      }
    });

    write_file("drink.json", fileData);
    res.status(201).json({
      message: "Updated Drink",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteDrink = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("drink.json");

    const foundedDrink = fileData.find((item) => item.id === id);

    if (!foundedDrink) {
      return res.status(404).json({
        message: "Drink not found",
      });
    }

    fileData.forEach((item, index) => {
      if (item.id === id) {
        fileData.splice(index, 1);
      }
    });

    write_file("drink.json", fileData);
    res.status(201).json({
      message: "Deleted Drink",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllDrinks,
  addDrink,
  getOneDrink,
  updateDrink,
  deleteDrink,
};
