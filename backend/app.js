
const express = require("express")
const path = require("path");
const app = express()
const cors = require("cors");
app.use(cors({ origin: "*" })); // or your frontend URL

const { connectDatabase } = require("./database")
require('dotenv').config()

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json())
app.use(express.urlencoded({extended : true}))
// telling nodejs to give access to uploads folder 
// app.use(express.static("./uploads"))  // this is original code

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//ROUTES HERE
const authRoute = require("./routes/auth/authRoute")
const userRoute = require("./routes/user/userRoute")
const reviewRoute = require("./routes/user/reviewRoute")
const adminRoutes = require("./routes/admin/adminRoute");

connectDatabase(process.env.MONGO_URI)
const debug = true; // or from .env: process.env.DEBUG = 'true'

//Api here
app.use("",authRoute)
app.use("",userRoute)
app.use("",reviewRoute)

app.use("/admin", adminRoutes);




app.listen(process.env.PORT, (req, res)=>{
    console.log(`Server is Listening to the PORT ${process.env.PORT}`)
})


module.exports = app

