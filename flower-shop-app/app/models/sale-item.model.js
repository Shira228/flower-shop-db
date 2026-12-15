module.exports = (sequelize, Sequelize) => { 
  const SaleItem = sequelize.define("saleitem", { 
    saleId: { type: Sequelize.INTEGER, primaryKey: true }, 
    goodsId: { type: Sequelize.INTEGER, primaryKey: true }, 
    qty: { type: Sequelize.INTEGER, allowNull: false, validate: { min: 1 } } 
  }); 
  return SaleItem; 
}; 