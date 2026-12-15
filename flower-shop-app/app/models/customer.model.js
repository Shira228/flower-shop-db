module.exports = (sequelize, Sequelize) => { 
  const Customer = sequelize.define("customer", { 
    fullName: { type: Sequelize.STRING(50), allowNull: false }, 
    phone: { type: Sequelize.STRING(40), allowNull: false, unique: true }, 
    email: { type: Sequelize.STRING(50), validate: { isEmail: true } } 
  }); 
  return Customer; 
}; 