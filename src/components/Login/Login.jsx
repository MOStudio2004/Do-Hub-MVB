import doHubLogo from "../../assets/DoHub App Logo.png";
import "./Login.css";
import googleLogo from "../../assets/google-color.svg";
import Design from "../../assets/Big Screens Design.png"
function Login (){
    return(
        <>
        <img className="Big-screen" src={Design} alt="design" />
        <img className="logo" src={doHubLogo} alt="Do Hub" />
        <hr />
        <div className="login-box">
            <p className="login-text">Login to DoHub</p>
            <input className="text-input" type="text" placeholder="Email address or mobile number" />
            <input type="password" placeholder="password" className="password-input" />
            <button className="login-btn">Login</button>
            <a className="forgot-password" href="#link">Forgot Password?</a>
            <p className="or">----- Or -----</p>
            <button className="google-login">
                <img src={googleLogo} alt="google-logo" />
                Continue with Google</button>
            <p className="Q">Don't have an account?</p>
            <button className="create-account-btn">Create new account</button>
        </div>
        </>
    )
}

export default Login;