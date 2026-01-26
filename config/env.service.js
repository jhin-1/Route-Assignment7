import dotenv from 'dotenv';
dotenv.config({path: './config/.env'});

const env = {
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME
}

export default env;