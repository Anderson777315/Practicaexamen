const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Cargar modelos con mayúscula (buena práctica)
db.Libro = require("./libro.model.js")(sequelize, Sequelize);
db.Estudiante = require("./estudiante.model.js")(sequelize, Sequelize);
db.Prestamo = require("./prestamo.model.js")(sequelize, Sequelize);

// Relaciones muchos a muchos
db.Libro.belongsToMany(db.Estudiante, { 
  through: db.Prestamo,
  foreignKey: 'libroId'
});

db.Estudiante.belongsToMany(db.Libro, { 
  through: db.Prestamo,
  foreignKey: 'estudianteId'
});

// Relaciones adicionales (opcional)
db.Prestamo.belongsTo(db.Libro, { foreignKey: 'libroId' });
db.Prestamo.belongsTo(db.Estudiante, { foreignKey: 'estudianteId' });

module.exports = db;
