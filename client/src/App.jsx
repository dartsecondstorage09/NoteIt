import ReceiptList from './components/receiptList'
import AuthForm from './components/AuthForm'
import { useState, useEffect } from 'react'


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('token') !== null);
  
  useEffect(() =>{
    const handleLogout = () => setIsLoggedIn(false);
    window.addEventListener('logout', handleLogout);
    return () => window.removeEventListener('logout', handleLogout);
  } ,[]);
  
  if(!isLoggedIn) return <AuthForm onLogin={() =>  setIsLoggedIn(true)} />;
  return <ReceiptList />
}
export default App