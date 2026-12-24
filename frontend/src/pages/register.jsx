import { useState } from 'react'


export default function  Register() {
    return(
        <>
            <div className="register">
                <header>Welcome to TEMPLATE. Register here</header>
                <label className="label">First name</label>
                <input className="input" placeholder="e.g. John" />
                <label className="label">Last name</label>
                <input type="text" placeholder=""/>
                <label className="label">Email</label>
                <input type="text" placeholder="e.g. john123@email.com"/>
                <label className="label">Date of Birth</label>
                <input type="date" placeholder=""/>
                <label className="label">Password</label>
                <input type="password" placeholder=""/>
                <label className="label">Confirm Password</label>
                <input type="password" placeholder=""/>
            </div>
        </>
    )
}