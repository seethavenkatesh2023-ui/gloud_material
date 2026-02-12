const {Sequelize} = require(`@sequelize/core`);
const {MsSqlDialect} = require(`@sequelize/mssql`);

const sequelize = new Sequelize({
    dialect : MsSqlDialect,
    server : 'localhost',
    port : 1433,
    database : 'Sequalize_ORM_DB',
    authentication :{
        type : 'default',
        options : {
            userName : 'Seetha',
            password : '1234',
        },
    },
    encrypt : false,
    trustServerCertificate : true
});

module.exports = sequelize;

sequelize.authenticate()
 .then(()=>console.log(`Database connected`))
 .catch(err => console.error(`DB connection error :`,err));