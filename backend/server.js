require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./src/config/database');



const PORT = process.env.PORT || 4001;

connectDatabase();

const server = app.listen(PORT, () => {
    console.log(
        `Shop Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`
    );
});
