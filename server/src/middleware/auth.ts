import type{Request,Response,NextFunction} from 'express';
import jwt from 'jsonwebtoken';
import {env} from '../config/env.ts';

export function requireAuth(req:Request,res:Response,next:NextFunction){
    const header = req.headers.authorization;
    if(!header || !header.startsWith('Bearer ')) return res.status(401).json({error:'Not Logged in'});

    const token = header.slice(7);
    //verify
    try{
        const payload  = jwt.verify(token,env.jwtSecret) as {userId:number};
        req.userId = payload.userId;
        next();
    }catch{
        return res.status(401).json({error:'Invalid or expired token'});
    }
}