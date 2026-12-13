import {Pool,types} from 'pg';
const host = process.env.DATABASE_URL;
if(!host) throw new Error('DATABASE_URL missing from .env');
types.setTypeParser(1082,(value)=>value);
export const pool = new Pool({connectionString: host});

export function query(text:string,params?:any[]){
    return pool.query(text,params);
}