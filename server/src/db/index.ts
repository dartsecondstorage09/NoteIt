import {Pool,types} from 'pg';
import {env} from '../config/env.ts';

types.setTypeParser(1082,(value)=>value);
export const pool = new Pool({connectionString:env.databaseUrl});
pool.on('error',(err) => console.error('Lost a database connection', err.message));