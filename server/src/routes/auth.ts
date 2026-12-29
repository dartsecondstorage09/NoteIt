import express from 'express';
import {signupLimiter, loginLimiter} from '../middleware/rateLimit.ts';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {query} from '../db/index.ts';
import {env} from '../config/env.ts'
import {validateSignup, validateLogin, normalizeEmail} from '../validation/auth.ts';
const router = express.Router();

//sign up route
router.post('/signup', signupLimiter, async (req:express.Request,res:express.Response) =>{
    const errors = validateSignup(req.body);
    if(errors.length) return res.status(400).json({errors});
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;

    const existing = await query('SELECT id FROM users WHERE email=$1',[email]);
    if(existing.rows.length) return res.status(409).json({error:'Email already in use'});

    const password_hash = await bcrypt.hash(password,12);
    const user = await query('INSERT INTO users(email,password_hash) VALUES ($1,$2) RETURNING id',[email,password_hash]);
    res.status(201).json({token: createToken(user.rows[0].id)});
});

//login route
router.post('/login',loginLimiter, async(req:express.Request,res:express.Response) =>{
    const errors = validateLogin(req.body);
    if(errors.length) return res.status(400).json({errors});
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;

    const user = await query('SELECT id, password_hash FROM users WHERE email=$1',[email]);
    if(!user.rows.length || !(await bcrypt.compare(password,user.rows[0].password_hash))) return res.status(401).json({error:'Invalid email or password'});

    res.json({token:createToken(user.rows[0].id)})
});

function createToken(userId:number):string{
    return jwt.sign(
        {userId},
        env.jwtSecret,
        {expiresIn:'15m'}
    );
}
export default router;