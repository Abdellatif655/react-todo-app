function Filters({ currentFilter, setFilter }) {
    const filters = [
        { id: 'all', label: 'Toutes' },
        { id: 'active', label: 'En cours' },
        { id: 'completed', label: 'Terminées' }
    ];

    return (
        <div className="filters">
            {filters.map(filter => (
                <button
                    key={filter.id}
                    className={`filter-button ${currentFilter === filter.id ? 'active' : ''}`}
                    onClick={() => setFilter(filter.id)}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}

export default Filters;
