const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  port: dbConfig.port,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.goodsGroup = require("./goods-group.model.js")(sequelize, Sequelize);
db.goods = require("./goods.model.js")(sequelize, Sequelize);
db.priceList = require("./price-list.model.js")(sequelize, Sequelize);
db.priceListItem = require("./price-list-item.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.customer = require("./customer.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.saleItem = require("./sale-item.model.js")(sequelize, Sequelize);

// R1: самосвязь групп товаров
db.goodsGroup.belongsTo(db.goodsGroup, { as: "parent", foreignKey: "baseGoodsGroup", onDelete: "CASCADE" });
db.goodsGroup.hasMany(db.goodsGroup, { as: "children", foreignKey: "baseGoodsGroup" });

// R2: группа -> товары
db.goods.belongsTo(db.goodsGroup, { foreignKey: "goodsGroupId", onDelete: "RESTRICT" });
db.goodsGroup.hasMany(db.goods, { foreignKey: "goodsGroupId" });

// R5: список цен -> продажи
db.sale.belongsTo(db.priceList, { foreignKey: "priceListId", onDelete: "RESTRICT" });
db.priceList.hasMany(db.sale, { foreignKey: "priceListId" });

// R9-R11: три роли сотрудников в продаже
db.sale.belongsTo(db.employee, { as: "seller", foreignKey: "sellerId", onDelete: "RESTRICT" });
db.sale.belongsTo(db.employee, { as: "cashier", foreignKey: "cashierId", onDelete: "RESTRICT" });
db.sale.belongsTo(db.employee, { as: "issuer", foreignKey: "issuerId", onDelete: "RESTRICT" });
db.employee.hasMany(db.sale, { as: "salesAsSeller", foreignKey: "sellerId" });
db.employee.hasMany(db.sale, { as: "salesAsCashier", foreignKey: "cashierId" });
db.employee.hasMany(db.sale, { as: "salesAsIssuer", foreignKey: "issuerId" });

// R8: покупатель -> продажи
db.sale.belongsTo(db.customer, { foreignKey: "customerId", onDelete: "RESTRICT" });
db.customer.hasMany(db.sale, { foreignKey: "customerId" });

// R3 + R6: товары в списке цен
db.priceList.belongsToMany(db.goods, { through: db.priceListItem, foreignKey: "priceListId", otherKey: "goodsId" });
db.goods.belongsToMany(db.priceList, { through: db.priceListItem, foreignKey: "goodsId", otherKey: "priceListId" });

// R4 + R7: товары в продаже
db.sale.belongsToMany(db.goods, { through: db.saleItem, foreignKey: "saleId", otherKey: "goodsId" });
db.goods.belongsToMany(db.sale, { through: db.saleItem, foreignKey: "goodsId", otherKey: "saleId" });

module.exports = db;