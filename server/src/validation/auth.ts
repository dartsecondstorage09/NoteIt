export function validateSignup(body:{email:string,password:string}): string[]{
    if(!body || typeof body !== 'object') return ['Send the email and password as JSON'];
    const errors:string[] = [];
    const {email,password} = body;
    if(typeof email !== 'string' || !email.trim()) errors.push('Email is required');
    else if(email.trim().length > 254) errors.push('Email too long');
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.push('Email must be a valid address');
    if(typeof password !== 'string') errors.push('Password required');
    else if(password.length < 8) errors.push('Password must be at least 8 characters');
    else if(Buffer.byteLength(password) > 72) errors.push('Password must be 72 bytes or fewer');
    return errors;
}
export function validateLogin(body:{email:string,password:string}): string[]{
    if(!body || typeof body !== 'object') return ['Send the email and password as JSON.'];
    const errors:string[] = [];
    const {email,password} = body;
    if(typeof email !== 'string' || !email.trim()) errors.push('Email is required');
    //lost must not reveal or enforce signup's rules.
    if(typeof password !== 'string' || !password.trim()) errors.push('Password is required');
    else if(Buffer.byteLength(password) > 72) errors.push('Password is too long');
    return errors;
}
export function normalizeEmail(email:string): string{
    return email.trim().toLowerCase();
}