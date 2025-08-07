module.exports = (sequelize, Sequelize) => {
    const Estudiante = sequelize.define("estudiante", {

        nombre: {
            type: Sequelize.STRING,
        },
        carnet: {
            type: Sequelize.STRING,
            unique: true     // Cada carnet debe ser único
        },
        correo: {
            type: Sequelize.STRING,
        }
    });

    return Estudiante;
};