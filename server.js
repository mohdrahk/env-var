const express = require("express")
const app = express()

// Another way of writing
// const dotenv = require(".dotenv")
// dotenv.config()

require("dotenv").config()

app.get("/", (req, res) => {
  res.send("the server is listening")
})

app.listen(3000, () => {
  console.log(`The sceret is ${process.env.SECRET_PASSWORD}`)
  console.log("Listening on port 3000")
})
