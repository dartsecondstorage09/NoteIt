import type {Request, Response, NextFunction} from 'express';

const isDev = process.env.NODE_ENV === 'development';

export function errorHandler(err:any, req:Request, res:Response, next:NextFunction){
    //response already started, let express handle it
    if(res.headersSent) return next(err);
    //bad request bodies (from express.json())
    if(err.type === 'entity.parse.failed')
        return res.status(err.status).json({error:'The request body is not valid JSON.'});
    if(err.type ==='entity.too.large')
        return res.status(err.status).json({error:'The request body is too large.'});
    //postgres errors
    switch(err.code){
        case '23505' : return res.status(409).json({error:'Already exists'});
        case '22P02' : return res.status(400).json({error:'Invalid ID or value format'});
        case '23503' : return res.status(400).json({error: 'Related record not found'});
        case '23514' : return res.status(400).json({error:'Value not allowed'});
    }
    //everything else
    console.error(err);
    res.status(500).json({error:'Something went wrong on the server.' + (isDev ? ' ' + err.message : '')} );
}