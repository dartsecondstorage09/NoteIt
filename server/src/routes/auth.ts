import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {query} from '../db/index.ts';
import {env} from '../config/env.ts'
const router = express.Router();

//sign up route
router.post('/signup', async (req:express.Request,res:express.Response) =>{
    const {email,password} = req.body;
    if(!email || !password || password.length < 8) return res.status(400).json({error:'Email & 8+ character password required'});

    const existing = await query('SELECT * FROM users WHERE email=$1',[email]);
    if(existing.rows.length) return res.status(400).json({error:'Email already in use'});

    const password_hash = await bcrypt.hash(password,12);
    const user = await query('INSERT INTO users(email,password_hash) VALUES ($1,$2) RETURNING id,email',[email,password_hash]);
    res.status(201).json({token: createToken(user.rows[0].id)});
});

//login route
router.post('/login', async(req:express.Request,res:express.Response) =>{
    const {email,password} = req.body;
    const user = await query('SELECT * FROM users WHERE email=$1',[email]);
    if(!user.rows.length || !(await bcrypt.compare(password,user.rows[0].password_hash))) return res.status(401).json({error:'Invalid email or password'});

    res.json({token:createToken(user.rows[0].id)})
});

function createToken(userId:number):string{
    return jwt.sign(
        {userId:userId},
        env.jwtSecret!,
        {expiresIn:'1h'}
    );
}
export default router;