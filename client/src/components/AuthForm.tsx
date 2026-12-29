import { useState } from 'react';
import '@fontsource/inter/latin-300.css'; // thin font for the tagline
import {login,signup} from '../utils/api';
import {EyeIcon, LockIcon, MailIcon} from './icons';

export default function AuthForm({onLogin}:{onLogin:() => void}){
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [showPassword,setShowPassword] = useState(false);
    const [isSignup,setIsSignup] = useState(false);
    const [error,setError] = useState<string | null>(null);
    const [isSending,setIsSending] = useState(false);
    
    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        setError(null);
        setIsSending(true);
        try{
            if(isSignup) await signup(email,password);
            else await login(email,password);
            onLogin();
        }catch(err){
            setError(err instanceof Error ? err.message: 'Something went wrong.');
        }finally{
            setIsSending(false);
        }
    }
    return(
        <main className='auth-page'>
            <div className='auth-photo'>
                <p className='auth-photo__brand'>NoteIt</p>
                <p className='auth-photo__title'>Tax season</p>
                <p className='auth-photo__tagline'>Keep every receipt in one place.</p>
            </div>
            <form className='auth-form' onSubmit={handleSubmit}>
                <h1>{isSignup ? 'Create your account' : 'Log in to your account'}</h1>
                <div className='form-field'>
                    <label htmlFor='auth-email'>Email</label>
                    <div className='input-icon'>
                        <MailIcon />
                        <input type='email' id='auth-email' className='form-input' placeholder='Enter your email' autoComplete='email' required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                </div>
                <div className='form-field'>
                    <label htmlFor='auth-password'>Password</label>
                    <div className='input-icon password-field'>
                        <LockIcon />
                        <input type={showPassword ? 'text' : 'password'} id='auth-password' className='form-input' placeholder='Enter your password' required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={isSignup ? 8 : undefined} />
                        <button type='button' className='password-field__toggle' aria-label='Show password' aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)}>
                            <EyeIcon />
                        </button>
                    </div>
                </div>
                {error && <p className='form-error' role='alert'>{error}</p>}
                <button className='button button--primary' type='submit' disabled={isSending}>
                    {isSignup ? 'Sign up' : 'Log in'}
                </button>
                <p className='auth-form__switch'>
                    {isSignup ? 'Already have an account? ' : "Don't have an account? "}
                    <button type='button' className='link-button' onClick={() => {setIsSignup(!isSignup); setError(null);}}>
                        {isSignup ? 'Log in' : 'Register'}
                    </button>
                </p>
            </form>
        </main>
    )
}