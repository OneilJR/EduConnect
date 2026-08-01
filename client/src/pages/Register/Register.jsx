import "./Register.css";
import {Link} from "react-router-dom";


function Register(){

return(

<div className="auth-page">

<div className="auth-card">

<h1>
Create Account
</h1>

<p>
Join EduConnect today
</p>


<input placeholder="Full Name"/>

<input placeholder="Email"/>

<input 
type="password"
placeholder="Password"
/>


<button>
Register
</button>


<p className="switch">

Already have an account?

<Link to="/login">
 Login
</Link>

</p>


</div>

</div>

)

}

export default Register;