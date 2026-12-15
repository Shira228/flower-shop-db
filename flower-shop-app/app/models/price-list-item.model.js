module.exports = (sequelize, Sequelize) => { 
  const PriceListItem = sequelize.define("pricelistitem", { 
    priceListId: { type: Sequelize.INTEGER, primaryKey: true }, 
    goodsId: { type: Sequelize.INTEGER, primaryKey: true }, 
    price: { type: Sequelize.DECIMAL(8, 2), allowNull: false, validate: { min: 0.01 } } 
  }); 
  return PriceListItem; 
}; 