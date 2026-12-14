import {Pool,types} from 'pg';

const connectionString = process.env.DATABASE_URL;
if(!connectionString) throw new Error('DATABASE_URL missing from .env');

types.setTypeParser(1082,(value)=>value);
export const pool = new Pool({connectionString});
pool.on('error',(err) => console.error('Lost a database connection', err.message));