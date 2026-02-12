import React from 'react'
import './Login.css'

const Login = () => {
  return (
    <div className="login">
        <div className="container">
            <div className="login__container">
                <h1 className='login__title'>STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS</h1>
                <div className="login__inp">
                    <input type="email" name="" id="" placeholder='Enter your email address'/><br /><br />
                    <button className='login__button'>Subscribe to Newsletter</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login