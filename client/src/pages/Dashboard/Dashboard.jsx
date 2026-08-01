import Sidebar from "../../components/Sidebar/Sidebar";
import "./Dashboard.css";


function Dashboard(){

return(

<div className="dashboard">

<Sidebar/>


<main className="dashboard-content">


<h1>
Welcome Back 👋
</h1>


<div className="stats">


<div>
<h2>120</h2>
<p>Courses</p>
</div>


<div>
<h2>35</h2>
<p>Students</p>
</div>


<div>
<h2>8</h2>
<p>Certificates</p>
</div>


</div>



<section className="recent">

<h2>
Recent Learning
</h2>


<div className="learning-card">

<h3>
Full Stack Development
</h3>

<p>
Continue where you stopped.
</p>

</div>


</section>


</main>


</div>

)

}


export default Dashboard;