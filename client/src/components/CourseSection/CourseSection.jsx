import "./CourseSection.css";

function CourseSection(){

const courses=[
{
title:"Full Stack Web Development",
desc:"Master frontend and backend technologies.",
icon:"💻"
},
{
title:"Artificial Intelligence",
desc:"Learn machine learning and modern AI.",
icon:"🤖"
},
{
title:"Cyber Security",
desc:"Protect systems and networks professionally.",
icon:"🔐"
},
{
title:"UI/UX Design",
desc:"Create beautiful digital experiences.",
icon:"🎨"
}
];


return(

<section className="courses">

<h2>
Featured <span>Courses</span>
</h2>

<p className="subtitle">
Learn skills that prepare you for the future.
</p>


<div className="course-grid">

{
courses.map((course,index)=>(

<div className="course-card" key={index}>

<div className="course-icon">
{course.icon}
</div>

<h3>
{course.title}
</h3>

<p>
{course.desc}
</p>

<button>
Start Learning
</button>

</div>

))
}

</div>


</section>

)

}

export default CourseSection;