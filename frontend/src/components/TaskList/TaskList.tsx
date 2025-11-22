import React from 'react';
import TaskCard from '../TaskCard/TaskCard';
import { useTasks } from '../../hooks/useTasks';

const TaskList: React.FC<{ boardId: string }> = ({ boardId }) => {
    const { tasks, deleteTask } = useTasks(boardId);

    return (
        <div className="task-list">
            {tasks.length === 0 ? (
                <p>No tasks available. Create a new task!</p>
            ) : (
                tasks.map(task => (
                    <TaskCard 
                        key={task.id} 
                        task={task} 
                        onDelete={() => deleteTask(task.id)} 
                    />
                ))
            )}
        </div>
    );
};

export default TaskList;