import {Pool,types} from 'pg';
import {env} from '../config/env.ts';

types.setTypeParser(1082,(value)=>value);
export function query(text:string,params?:any[]){
    return pool.query(text,params);
}
export const pool = new Pool({connectionString:env.databaseUrl});
pool.on('error',(err) => console.error('Lost a database connection', err.message));