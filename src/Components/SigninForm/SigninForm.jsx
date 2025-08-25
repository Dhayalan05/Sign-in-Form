import { useState } from 'react';

import './SigninForm.css'

function SigninForm() {
    const [action, setAction] = useState("Login");
 


    return (
        <div className="container">
         
                <div className="header">
                    <div className="text">{action}</div>
                    <div className="underline"></div>
                </div>
                <div className="inputs">
                     {action==="Login"?<div></div>:  <div className="input">
                        <input type="text" placeholder="Name" />
                    </div>}
                  

                    <div className="input">
                        <input type="email" placeholder="Email Id" />
                    </div>

                    <div className="input">
                        <input type="password" placeholder="Password" />
                    </div>
                </div>
                {action==="Sign In"?<div></div>:              <div className="forgot-password">Lost password? <span>Clik Here</span></div>}
  
                <div className="submit-container">
                    <div className={action === "Login" ? "submit gray" : "submit"} onClick={() =>
                        setAction("Sign In")}>Sign In  </div>

                    <div className={action === "Sign In" ? "submit gray" : "submit"}
                        onClick={() => setAction("Login")}> Login
                    </div>
                </div>

        
        </div>
    )
}

export default SigninForm