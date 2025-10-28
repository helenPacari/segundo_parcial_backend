const { models } = require('../../libs/sequelize');

async function seedEmpleados() {
    try {
        const empleados = [
            { nombre: 'Esteban', apellido: 'Mendoza', correo: 'esteban.mendoza@example.com', salario: 3600.75 },
            { nombre: 'Lucía', apellido: 'Ortega', correo: 'lucia.ortega@example.com', salario: 4200.50 },
            { nombre: 'Mateo', apellido: 'Ruiz', correo: 'mateo.ruiz@example.com', salario: 3100.20 },
            { nombre: 'Camila', apellido: 'Vargas', correo: 'camila.vargas2@example.com', salario: 4800.90 },
            { nombre: 'Héctor', apellido: 'Núñez', correo: 'hector.nunez@example.com', salario: 2950.60 },
            { nombre: 'Mónica', apellido: 'Ramos', correo: 'monica.ramos@example.com', salario: 5300.00 },
            { nombre: 'Sebastián', apellido: 'Salazar', correo: 'sebastian.salazar@example.com', salario: 3300.40 },
            { nombre: 'Daniela', apellido: 'Reyes', correo: 'daniela.reyes@example.com', salario: 4700.10 },
            { nombre: 'Julián', apellido: 'Cabrera', correo: 'julian.cabrera@example.com', salario: 3500.80 },
            { nombre: 'Gabriela', apellido: 'Ibarra', correo: 'gabriela.ibarra@example.com', salario: 4900.25 },
            { nombre: 'Luisana', apellido: 'Pardo', correo: 'luisana.pardo@example.com', salario: 4500.60 },
            { nombre: 'Rodrigo', apellido: 'Campos', correo: 'rodrigo.campos@example.com', salario: 3200.90 },
            { nombre: 'Verónica', apellido: 'Salinas', correo: 'veronica.salinas@example.com', salario: 5100.00 },
            { nombre: 'Adrián', apellido: 'Peña', correo: 'adrian.pena@example.com', salario: 3400.50 },
            { nombre: 'Paola', apellido: 'Cordero', correo: 'paola.cordero@example.com', salario: 4800.75 },
            { nombre: 'Fernando', apellido: 'Luna', correo: 'fernando.luna@example.com', salario: 3700.20 }
        ];



        for (const empleado of empleados) {
            await models.Empleado.create(empleado);
        }

        console.log('Seed de empleados completado');
    } catch (error) {
        console.error('Error en seed de empleados:', error);
    }
}

if (require.main === module) {
    seedEmpleados()
        .then(() => process.exit())
        .catch(err => {
            console.error(err);
            process.exit(1);
        });
}

module.exports = seedEmpleados;
