import React from "react";
import Container from "../shared/container";
import Tasks from "./Tasks";
import AddTaskForm from "./AddTaskForm";
import TaskList from "../pages/TaskList";
import About from "./About";
import Contact from "./Contact";
import Footer from "../pages/Footer";


const Home = () => {
  return (
   <div >



     <Container className="bg-gradient-to-r from-blue-100 to-indigo-200   ">
      <div className="  min-h-screen flex flex-col items-center justify-center text-center px-4">
        {/* Main Heading */}
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
          Welcome to <span className="text-blue-600">Task Manager</span>
        </h1>

        {/* Subheading */}
        <p className="text-gray-700 text-lg sm:text-xl mb-6 max-w-xl">
          Organize your tasks, track your progress, and stay productive! Add
          tasks, mark them as complete, and manage everything easily from one
          place.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/tasks"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition duration-300"
          >
            Add New Task
          </a>
          <a
            href="/completed"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition duration-300"
          >
            View Completed
          </a>
        </div>

        {/* Illustration or Image */}
        <div className="mt-12">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2910/2910763.png"
            alt="Task illustration"
            className="w-64 mx-auto"
          />
        </div>

        {/* Footer text */}
        <p className="text-gray-500 mt-12 text-sm">
          Task Manager
        </p>
      </div>
         <Tasks />
    
     <About />
    <Contact />
    <Footer />
    
  
    </Container>


    {/* <Tasks /> */}
   </div>
  );
};

export default Home;
