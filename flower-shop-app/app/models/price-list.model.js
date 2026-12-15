module.exports = (sequelize, Sequelize) => { 
  const PriceList = sequelize.define("pricelist", { 
    category: { type: Sequelize.STRING(50), allowNull: false }, 
    plDate: { type: Sequelize.DATEONLY, allowNull: false } 
  }, { 
    indexes: [{ unique: true, fields: ["category", "plDate"] }] 
  }); 
  return PriceList; 
}; 