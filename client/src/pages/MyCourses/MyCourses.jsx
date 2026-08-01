import Sidebar from "../../components/Sidebar/Sidebar";
import "./MyCourses.css";


function MyCourses(){

const courses=[
"React Development",
"Python Programming",
"Cyber Security"
];


return(

<div className="dashboard">

<Sidebar/>


<div className="dashboard-content">

<h1>
My Courses
</h1>


<div className="course-list">

{
courses.map((c,i)=>(

<div className="course-item" key={i}>

<h2>{c}</h2>

<p>
Progress 75%
</p>

</div>

))
}


</div>


</div>


</div>

)

}


export default MyCourses;