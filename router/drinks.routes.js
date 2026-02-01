const {Router} = require("express")
const { getAllDrinks, addDrink, getOneDrink, updateDrink, deleteDrink } = require("../controller/drinks.controller")

const drinkRouter = Router()

drinkRouter.get("/get_all_drinks", getAllDrinks)
drinkRouter.post("/add_drink", addDrink)
drinkRouter.get("/get_one_drink/:id", getOneDrink)
drinkRouter.put("/update_drink/:id", updateDrink)
drinkRouter.delete("/delete_drink/:id", deleteDrink)

module.exports = drinkRouter