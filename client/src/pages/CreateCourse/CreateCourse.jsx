import Sidebar from "../../components/Sidebar/Sidebar";
import "./CreateCourse.css";


function CreateCourse(){

return(

<div className="dashboard">

<Sidebar/>


<div className="dashboard-content">

<h1>
Create Course
</h1>


<div className="form-card">

<input placeholder="Course Title"/>

<textarea placeholder="Description"/>

<button>
Create Course
</button>

</div>


</div>


</div>

)

}


export default CreateCourse;