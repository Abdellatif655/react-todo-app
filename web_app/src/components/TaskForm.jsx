import { useState } from 'react';

function TaskForm({ addTask }) {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        // Don't add empty tasks
        if (inputValue.trim() === '') {
            return;
        }

        addTask(inputValue.trim());
        setInputValue(''); // Clear input after adding
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                className="task-input"
                placeholder="Ajouter une nouvelle tâche..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="add-button">
                + Ajouter
            </button>
        </form>
    );
}

export default TaskForm;
