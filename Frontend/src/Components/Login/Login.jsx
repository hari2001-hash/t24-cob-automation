import React, { useState, useContext, createContext} from 'react';
import './Login.scss'; // Import your CSS file
import ASPLogo from '../../assets/aspireLogo-1.png';

import logo from '../../assets/logo1.png'

import { Context } from '../../App';
import {  useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
 
const LoginForm = () => {
    const value = useContext(Context);
    const navigate = useNavigate();
   
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const[isLogIn, setIsLogIn] = useState(false);
   
    const handleSubmit = (e) => {
      if (username.trim() === ''); {
        document.getElementById("error-message").innerText="Enter Username";
      }
      if(password.trim() === '') {
        document.getElementById("error-message").innerText="Enter Password";
      };
 
      console.log("Inside Handle submit......");
      e.preventDefault();
      console.log("Username:", username);
      if(username==='aspireCOBAdmin' && password==='123456'){
        setIsLogIn(true);
        value.setIsLoggedIn(true);
        toast.success("Login successfull" , { autoClose: 700 });
        navigate('/home');    
      } else if(username!='aspireCOBAdmin'){
        document.getElementById("error-message").innerText="Enter Valid Username";
      }else if(password!='aspireCOBAdmin'){
        document.getElementById("error-message").innerText="Enter Valid Password";
      }
 
     
    };
    const navigateHome = () => {
 
      console.log("Going to Home Page");
      if (value.isLoggedIn) {  
          try {
              if (username.trim() === '') throw  new Error("*Enter the User Name Correctly");    
              if(password.trim() === '')  throw new Error("*Enter the password Correctly");
              alert("login Successfully");
              navigate('/');    
          } catch (error) {
              document.getElementById("loginFeild").innerText=error.message
          }            
      } else {  
          try {          
              if (username.trim() === '') throw  new Error("*Enter the User Name Correctly");
              if(password.trim() === '')  throw new Error("*Enter the Password Correctly");
              alert("Ivalid Login ");
              navigate('/login');              
          } catch (error) {              
              document.getElementById("registerFeild").innerText=error.message        
          }  
      }
  };
 
  return (
    
    
    <div className="container-flod">

<div
  style={{ all: "unset" }}  // reset all inherited CSS styles
  className="flex justify-between items-center w-full px-6 py-4"
>
  <a href="" style={{ all: "unset", cursor: "pointer" }}>
    <img
      src={logo}
      alt="Logo"
      style={{ display: "block", width: "100px", height: "auto" }}
    />
  </a>
 <a
  href="/aio/aio.html"
  style={{
    all: "unset",       // reset all inherited styles
    position: "fixed",  // fixed to viewport
    top: 0,             // top edge
    right: 0,           // right edge
    margin: "10px",     // optional spacing from edges
    cursor: "pointer",
    zIndex: 9999        // make sure it’s on top of everything
  }}
>
  <img
    src={ASPLogo}
    alt="Aspire Logo"
    style={{ display: "block", width: "100px", height: "auto" }}
  />
</a>

</div>








      <div className="row justify-content-center align-items-center">
         
        <div className="col-md-4 login-content d-flex flex-column justify-content-center align-items-center gap-2 banner">
              <div className=" col-xl-12 col-md-12 col-sm-12 m-0 p-0 d-flex justify-content-center align-items-center gap-2 mt-4 mb-3">
              {/* <img src={ASPLogo} alt='Aspire Logo' className='ASPlogo px-2'></img> */}
              
                {/* <a href="/aio/aio.html" className="px-2">
    <img src={ASPLogo} alt="Aspire Logo" className="ASPlogo ASPlogo px-2" />
  </a> */}
              <div className="AIOLOGO d-flex flex-column justify-content-center align-items-center">
              {/* <img src={logo} alt='Aspire Logo' className='ASPlogo '></img> */}
                {/* <h3>AIO</h3> */}
              </div>
             
              </div>
              <div className="login-head col-xl-12 col-md-12 col-sm-12 flex justify-center">
  <h1 className="text-center text-white text-5xl">Login</h1>
</div>

             
               
                <div className="input-box d-flex gap-1 col-md-10 col-sm-12 mb-3">
                <svg width="20" height="20" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fillRule="evenodd" clipRule="evenodd" d="M4.50009 5C4.50009 2.51472 6.51481 0.5 9.00009 0.5C11.4854 0.5 13.5001 2.51472 13.5001 5C13.5001 7.48528 11.4854 9.5 9.00009 9.5C6.51481 9.5 4.50009 7.48528 4.50009 5Z" fill="white"/>
  <path fillRule="evenodd" clipRule="evenodd" d="M0.751333 19.1053C0.828673 14.6156 4.49207 11 9.00009 11C13.5082 11 17.1717 14.6157 17.2488 19.1056C17.254 19.4034 17.0824 19.676 16.8117 19.8002C14.4328 20.8918 11.7866 21.5 9.00041 21.5C6.21395 21.5 3.56752 20.8917 1.18841 19.7999C0.917738 19.6757 0.746203 19.4031 0.751333 19.1053Z" fill="white"/>
</svg>

                <input type="text" required name="userName" id="username" className='col-md-11 text-white'
                value={username} placeholder='Username'
                onChange={(e) => setUsername(e.target.value)}
                />
              </div>
             
              <div className="input-box d-flex gap-1 col-md-10 col-sm-12 ">
             <svg className='text-white' width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fillRule="evenodd" clipRule="evenodd" d="M12 1.5C9.10051 1.5 6.75 3.85051 6.75 6.75V9.75C5.09315 9.75 3.75 11.0931 3.75 12.75V19.5C3.75 21.1569 5.09315 22.5 6.75 22.5H17.25C18.9069 22.5 20.25 21.1569 20.25 19.5V12.75C20.25 11.0931 18.9069 9.75 17.25 9.75V6.75C17.25 3.85051 14.8995 1.5 12 1.5ZM15.75 9.75V6.75C15.75 4.67893 14.0711 3 12 3C9.92893 3 8.25 4.67893 8.25 6.75V9.75H15.75Z" fill="white"/>
</svg>

              <input type="password" required name="password" className='col-md-11 text-white' placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              />
              </div>  
              <div className="col-md-10 col-sm-12 d-flex justify-content-between mb-4">
                <div className="error-message col-md-6 col-sm-12" id="error-message"></div>
                <div className="forgot-password col-md-5 col-sm-12 ">
                                  {/* <a className='fb' style={{ color: '#D9863A' }}>Forgot Password?</a> */}

                <a className='fb text-white'>Forgot Password?</a>
                </div>
              </div>
              
 
             <div className="buttons col-xl-10 col-md-10 gap-2 col-sm-12 d-flex pb-4 justify-content-between">
             <input type="Reset" className='btn Reset-btn col-md-6 col-xs-12' value="Reset"  />
             <input type="submit" className='btn login-btn  col-md-6 col-xs-12 ' value="Login" onClick={handleSubmit} />
             </div>
             {/* <div className="banner-btm col-xl-12 col-md-12 col-sm-12 mt-4 p-0 "></div> */}
        </div>
      </div>
    </div>
  );
  }
 
 
export default LoginForm;