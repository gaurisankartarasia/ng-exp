import sequelize from '../config/database.js';
import defineUserModel from './User.js';

const db = {};

// Initialize models
db.User = defineUserModel(sequelize);
// db.Product = defineProductModel(sequelize); // Example

// **Define Programmatic Relations Here**
// A User can have many Products. The foreign key 'userId' will be added to the Product table.
// db.User.hasMany(db.Product, {
//   foreignKey: {
//     name: 'userId',
//     allowNull: false
//   }
// });
// db.Product.belongsTo(db.User, { foreignKey: 'userId' });

db.sequelize = sequelize;
// db.Sequelize = Sequelize;

export default db;
