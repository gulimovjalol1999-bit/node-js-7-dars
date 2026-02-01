const express = require("express")
require("dotenv").config()
const cors = require("cors")
const productRouter = require("./router/product.routes")
const userRouter = require("./router/user.routes")
const drinkRouter = require("./router/drinks.routes")
const animalRouter = require("./router/animal.routes")
const fruitRouter = require("./router/fruit.routes")

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())


// router
app.use(productRouter)
app.use(userRouter)
app.use(drinkRouter)
app.use(animalRouter)
app.use(fruitRouter)

app.listen(PORT, () => {
  console.log("Server is running at: " + PORT);
})