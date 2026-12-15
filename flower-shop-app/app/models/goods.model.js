module.exports = (sequelize, Sequelize) => { 
  const Goods = sequelize.define("goods", { 
    name: { type: Sequelize.STRING(50), allowNull: false, unique: true }, 
    article: { type: Sequelize.STRING(40), allowNull: false, unique: true }, 
    goodsGroupId: { type: Sequelize.INTEGER, allowNull: false }, 
    country: { type: Sequelize.STRING(50) }, 
    freshDays: { type: Sequelize.INTEGER, validate: { min: 1 } }, 
    unit: { type: Sequelize.STRING(50), allowNull: false, defaultValue: "шт" }, 
    description: { type: Sequelize.STRING(256) } 
  }); 
  return Goods; 
}; 