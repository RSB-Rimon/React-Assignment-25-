
import Container from "../shared/container";

const TaskCard = ({ task, onComplete, onDelete }) => {
  return (
    <Container>
      <div className="">



        <div className=" rounded-lg p-4 shadow-2xl transition transform hover:scale-105 bg-white sm:hover:bg-blue-50">
        <h3 className="text-lg font-semibold ">{task.title}</h3>
        <p className="text-gray-500">Deadline: {task.deadline}</p>
        <button className="btn btn-soft btn-primary">{task.priority}</button>
        
       

        <div className="mt-2 flex gap-2">
          { (
            <button
              onClick={() => onComplete(task.id)}
              className="btn btn-success"
            >
              Complete
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="btn btn-neutral"
          >
            Delete
          </button>
        </div>
      </div>
      </div>
    </Container>
  );
};

export default TaskCard;
