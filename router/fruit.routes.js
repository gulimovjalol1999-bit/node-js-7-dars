const {Router} = require("express")
const { getAllFruits, addFruits, getOneFruits, updateFruits, deleteFruits } = require("../controller/fruit.controller")

const fruitRouter = Router()

fruitRouter.get("./get_all_fruits", getAllFruits)
fruitRouter.post("./add_drink", addFruits)
fruitRouter.get("./get_one_fruit/:id", getOneFruits)
fruitRouter.put("./update_fruit/:id", updateFruits)
fruitRouter.delete("./delete_fruit", deleteFruits)

module.exports = fruitRouter