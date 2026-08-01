import Sidebar from "../../components/Sidebar/Sidebar";
import "./Profile.css";


function Profile(){

return(

<div className="dashboard">

<Sidebar/>

<div className="dashboard-content">


<h1>
My Profile
</h1>


<div className="profile-card">

<h2>
Student Name
</h2>

<p>
Software Engineering Student
</p>


<button>
Edit Profile
</button>

</div>


</div>

</div>

)

}


export default Profile;