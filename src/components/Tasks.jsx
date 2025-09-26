import React from "react";
import Container from "../shared/container";
import TaskList from "../pages/TaskList";
import AddTaskForm from "./AddTaskForm";




const Tasks = () => {
  return (
 


     <Container >

      <div className="flex justify-center  items-center ">
        <h1 className="text-3xl font-semibold mt-4">Tasks</h1>
      </div>
<div className="flex gap-7  sm:flex flex-col lg:flex-row ">

  
      <div className="w-full">
         <TaskList />

      </div>
      <div className=" w-6/12  ">
         <AddTaskForm />

      </div>
</div>

     

   <div className="mt-10">
      
      
   </div>
    -
     
    </Container>
  
  );
};

export default Tasks;
