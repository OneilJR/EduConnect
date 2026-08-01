import "./Login.css";
import { Link } from "react-router-dom";

function Login(){

return(

<div className="auth-page">

<div className="auth-card">

<h1>
Welcome Back
</h1>

<p>
Login to continue learning
</p>


<input 
type="email"
placeholder="Email"
/>


<input 
type="password"
placeholder="Password"
/>


<button>
Login
</button>


<p className="switch">

Don't have an account?

<Link to="/register">
 Register
</Link>

</p>


</div>

</div>

)

}

export default Login;