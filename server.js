const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use((req, res, next) => {

  console.log(
    `${req.method} ${req.url} ${new Date()}`
  );

  next();
});
app.use("/api/books", require("./routes/books"));
app.use((req, res) => {

  res.status(404).json({
    message: "Route not found"
  });
});
console.log("URI =", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
.then(() => {

  console.log("MongoDB Connected");

  app.listen(process.env.PORT, () => {

    console.log(
      `Server Running on Port ${process.env.PORT}`
    );

  });

})
.catch(err => {

  console.log(err);

});