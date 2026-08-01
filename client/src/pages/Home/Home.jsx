import "./Home.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import CourseSection from "../../components/CourseSection/CourseSection";

function Home(){

return(

<>

<Navbar/>

<section className="hero">

<div className="left">

<h1>

Learn Without

<span> Limits.</span>

</h1>

<p>

Discover world-class online courses taught by experienced instructors.

Upgrade your career with practical skills and modern technology.

</p>

<div className="buttons">

<button className="explore">

Explore Courses

</button>

<button className="teacher">

Become Instructor

</button>

</div>

</div>

<div className="right">

<div className="glass">

<h2>120+</h2>

<p>Professional Courses</p>

<hr/>

<h3>Programming</h3>

<h3>Cyber Security</h3>

<h3>Artificial Intelligence</h3>

<h3>Web Development</h3>

</div>

</div>

</section>

<CourseSection/>

<Footer/>

</>

)

}

export default Home;