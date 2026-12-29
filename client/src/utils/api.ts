import type {NewReceipt} from '../components/manualEntryForm';

async function request(path:string, options:RequestInit = {}){
    const headers: Record<string,string> = {'Content-Type': 'application/json'};
    const token = localStorage.getItem('token');
    if(token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`/api${path}`, {...options, headers});
    if(response.status === 401 && token) logout();
    if(response.status === 204) return null;
    const data = await response.json();
    if(!response.ok) throw new Error(data.error ?? data.errors.join(' '));
    return data;
}
export async function signup(email:string,password:string){
    const data = await request('/auth/signup', {
        method: 'POST',
        body: JSON.stringify({email,password}),
    });
    localStorage.setItem('token',data.token);
}
export async function login(email:string,password:string){
    const data = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({email,password}),
    });
    localStorage.setItem('token',data.token);
}
export function logout(){
    localStorage.removeItem('token');
    window.dispatchEvent(new Event('logout'));
}
export async function getReceipts(){
    return request('/receipts');
}
export async function addReceipt(data:NewReceipt){
    return request('/receipts', {
        method: 'POST',
        body: JSON.stringify(data)
    });
}
export async function deleteReceipt(id:number){
    return request(`/receipts/${id}`, {method: 'DELETE' });
}