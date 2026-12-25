const express = require("express");
const app = express();

const route = require("./routes/product");

app.use(express.json());
app.use("/api", route);

app.listen(5000, () => {
  console.log("App running on port 5000");
});
