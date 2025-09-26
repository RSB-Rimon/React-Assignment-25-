
import React, { useState } from "react";

const AddTaskForm = () => {
  const [taskName, setTaskName] = useState("");
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setTaskName(e.target.value);
    if (error) setError("");
  };  

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!taskName) {
      setError("task name must be at least 3 characters");
      return;
    }
    if (taskName.length < 3) {
      setError("Task name must be at least 3 characters");
      return;
    }

   
    setError("");
    console.log("New Task:", taskName);

    
    setTaskName(""); 
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Task</h2>

      <form className="space-y-4 " onSubmit={handleSubmit}>
        <div>
          <label className="block font-medium mb-1">Task Name</label>
          <input
            onChange={handleInputChange}
            value={taskName}
            type="text"
            placeholder="Enter task name"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {error && <p className="text-red-500 mt-1">{error}</p>} {/* Validation message */}
        </div>

        {/* Deadline */}
        <div>
          <label className="block font-medium mb-1">Deadline</label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block font-medium mb-1">Priority</label>
          <select
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTaskForm;
