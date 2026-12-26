require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./app/models");

const app = express();
app.use(cors({ origin: "http://localhost:8081" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

async function syncWithRetry(attempts = 10, delayMs = 3000) {
  for (let i = 1; i <= attempts; i++) {
    try {
      await db.sequelize.sync();
      console.log("Synced db.");
      return;
    } catch (err) {
      console.log(`Failed to sync db (attempt ${i}/${attempts}): ${err.message}`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}
syncWithRetry();

app.get("/", (req, res) => {
  res.json({ message: "Welcome to flower-shop application." });
});

require("./app/routes/goodsgroup.routes.js")(app);
require("./app/routes/goods.routes.js")(app);
require("./app/routes/pricelist.routes.js")(app);
require("./app/routes/pricelistitem.routes.js")(app);
require("./app/routes/employee.routes.js")(app);
require("./app/routes/customer.routes.js")(app);
require("./app/routes/sale.routes.js")(app);
require("./app/routes/saleitem.routes.js")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
