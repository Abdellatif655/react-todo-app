function TaskItem({ task, toggleTask, deleteTask }) {
    return (
        <li className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-content">
                <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    id={`task-${task.id}`}
                />
                <label htmlFor={`task-${task.id}`} className="task-text">
                    {task.text}
                </label>
            </div>
            <button
                className="delete-button"
                onClick={() => deleteTask(task.id)}
                aria-label="Supprimer la tâche"
            >
                🗑️
            </button>
        </li>
    );
}

export default TaskItem;
