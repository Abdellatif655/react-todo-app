import TaskItem from './TaskItem';

function TaskList({ tasks, filter, toggleTask, deleteTask }) {
    // Filter tasks based on current filter
    const getFilteredTasks = () => {
        switch (filter) {
            case 'active':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            default:
                return tasks;
        }
    };

    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {
        return (
            <div className="empty-state">
                <p>🎯 {filter === 'completed' ? 'Aucune tâche terminée' : 'Aucune tâche à afficher'}</p>
            </div>
        );
    }

    return (
        <ul className="task-list">
            {filteredTasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />
            ))}
        </ul>
    );
}

export default TaskList;
