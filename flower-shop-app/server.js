require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");
const db = require("./app/models");

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.NODE_DOCKER_PORT || 8080;
const PUBLIC_PORT = process.env.NODE_LOCAL_PORT || PORT;

// Swagger setup (OpenAPI 3.0.0)
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Flower-Shop API",
      version: "1.0.0",
      description: "Интерактивная документация REST API для базы данных цветочного магазина"
    },
    servers: [
      {
        url: `http://localhost:${PUBLIC_PORT}`
      }
    ]
  },
  apis: ["./app/routes/*.routes.js"]
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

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

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
