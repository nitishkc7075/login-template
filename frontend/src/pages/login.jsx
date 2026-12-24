import { useState } from 'react'
import Register from './register.jsx'

export default function Login() {
    return(
    <>
    <div className="container">
        <div className="Login">
            <header>Login to TEMPLATE</header>
            <label className="label">Email</label>
            <input type="text" />
            <label className="label">Password</label>
            <button type="submit"></button>
        </div>
        <label>New to TEMPLATE</label>
    </div>
    </>
    );
}