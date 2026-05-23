const mongoose = require("mongoose");

const connectMainDB = async () => {
  await mongoose.connect(process.env.MAIN_DB_URI);
  console.log("Main DB connected: ASPIRE_HABBIT");
};

module.exports = connectMainDB;