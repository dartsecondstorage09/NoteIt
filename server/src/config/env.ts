import 'dotenv/config' //load .env into process.env

//get a variable or stop the server
function required(name:string):string{
    const value = process.env[name];
    if(!value) throw new Error(`${name} is missing from .env`);
    return value;
}
//export every setting in one object
export const env = {
    databaseUrl: required('DATABASE_URL'),
    jwtSecret: required('JWT_SECRET'),
    port: Number(process.env.PORT ?? 3001), //optional, defaults to 3001
};