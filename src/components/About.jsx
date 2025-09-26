import React from "react";
import Container from "../shared/container";

const About = () => {
  return (
    <Container>
      <div className="font-semibold text-5xl flex justify-center items-center m-10 ">
        <h1>About This <span className="text-green-700">Projects</span></h1>
      </div>
      <div className="flex justify-center items-center mt-4"> 
        <p className="text-slate-700 leading-relaxed ">
          This is a simple <span className="text-green-600 font-semibold text-xl">Task Management Application </span>built with <span className="text-orange-700 font-semibold text-xl">React</span> and
         <span className="text-blue-700 font-semibold text-xl"> TailwindCSS</span>. <br /> It allows users to add, complete, and delete tasks easily
          while keeping track of deadlines and priorities. <br /> The app also provides
          a Completed section to review <br /> finished tasks and ensures a smooth user
          experience with clean design and state management using React hooks.
        </p>
      </div>

      <div className="font-semibold text-4xl flex justify-center items-center m-10 "> 
        <h1 className="text-5xl text-green-500 font-semibold ">Make BY</h1>
      </div>


    {/* card section  */}
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 mb-10">

       <div className=" w-[300px] shadow-2xl transition-transform duration-300 hover:scale-105 mt-10 mx-auto rounded-xl  b">
        <img className=" w-full rounded-t-xl   shadow-2xl" src="https://miro.medium.com/0*x-HyaNxF4CJW0gSc.png" alt="React" />
       <div className="p-2 m-1">
           <h1 className="text-3xl text-[#2CA4BD]  flex items-center justify-center ">React</h1>
        <p>React.js, commonly known as React, <br /> is a declarative, component-based <br /> JavaScript library for building user interfaces.</p>
       </div>
      </div>
      <div className=" w-[300px] shadow-2xl transition-transform duration-300 hover:scale-105 mt-10 mx-auto rounded-xl  b">
        <img className=" w-full rounded-t-xl   shadow-2xl" src="data:image/jpeg;base64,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" alt="React" />
       <div className="p-2 m-1">
           <h1 className="text-3xl text-[#2CA4BD]  flex items-center justify-center ">Tailwind Css </h1>
        <p>Tailwind CSS does not have a specific "paragraph component" in the traditional sense of a pre-built UI component.</p>
       </div>
      </div>
      <div className=" w-[300px] shadow-2xl transition-transform duration-300 hover:scale-105 mt-10 mx-auto rounded-xl  b">
        <img className=" w-full rounded-t-xl   shadow-2xl" src="data:image/png;base64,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" alt="React" />
       <div className="p-2 m-1">
           <h1 className="text-3xl text-[#2CA4BD]  flex items-center justify-center "> <span className="text-gray-700">Daisy</span> Ui</h1>
        <p>daisyUI is a component library designed to work with Tailwind CSS, providing pre-built component classes to streamline web development</p>
       </div>
      </div>




   </div>
    </Container>
  );
};

export default About;
