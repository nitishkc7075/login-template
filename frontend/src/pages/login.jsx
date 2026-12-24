import { useState } from 'react'
import Register from './register.jsx'


export default function Login() {
    
    const [Regist,setRegist] = useState(false)
    
    if (Regist){
        return <Register />;
    }  
    
    return(
    <>
    <div className="counter">
        <div className="Login">
            <h1>Login to TEMPLATE</h1>
            <label className="label">Email</label>
            <input type="text" />
            <label className="label">Password</label>
            <input type="password" />
            <button type="submit">Login</button>
            <label>New to TEMPLATE,</label>
            <a 
                href="#register" 
                onClick={(e) => {
                    e.preventDefault();
                    setRegist(true);
                    }}>
                register here</a>
        </div>
    </div>
    </>
    );
}