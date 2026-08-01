import "./Sidebar.css";
import {Link} from "react-router-dom";


function Sidebar(){

return(

<aside className="sidebar">

<h2>
Edu<span>Connect</span>
</h2>


<nav>

<Link to="/dashboard">
Dashboard
</Link>


<Link to="/mycourses">
My Courses
</Link>


<Link to="/createcourse">
Create Course
</Link>


<Link to="/profile">
Profile
</Link>


</nav>


</aside>

)

}

export default Sidebar;