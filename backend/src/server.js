require("dotenv").config();

const app = require("./app");
const connectMainDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectMainDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});