import React from 'react'
import Container from '../shared/container'
import TaskCard from '../pages/TaskCard'

const Completed = ({tasks=[]}, onComplete, onDelete) => {
  return (
    <Container>


         <h2 className="text-xl font-bold mt-6 mb-4">Completed Tasks</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks completed yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={onComplete}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </Container>
  )
}

export default Completed