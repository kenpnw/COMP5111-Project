import { useState, useEffect, useMemo } from 'react';
import { TAB_CONFIG, API } from '../Interface/Interface.jsx';
import '../CSS/StartPage.css';

export default function StartPage() {
    // Basic State
    const [activeTab, setActiveTab] = useState('products');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // [NEW] Search State
    const [searchQuery, setSearchQuery] = useState('');

    // Modal State (Used for both Create and Edit)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create'); // 'create' or 'edit'
    const [formData, setFormData] = useState({});
    const [editingId, setEditingId] = useState(null);

    // 1. Fetch Data
    const fetchData = async () => {
        setLoading(true);
        setError(null);
        const config = TAB_CONFIG[activeTab];

        try {
            const result = await API.getAll(config.endpoint);
            setData(result);
        } catch (err) {
            console.error("Fetch error:", err);
            setError(err.message || "Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        setFormData({});
        setIsModalOpen(false);
        setSearchQuery(''); // Reset search on tab change
    }, [activeTab]);

    // [NEW] Search Logic: Filter data locally
    const filteredData = useMemo(() => {
        if (!searchQuery) return data;

        const lowerQuery = searchQuery.toLowerCase();
        return data.filter(item => {
            // Search across all values in the object
            return Object.values(item).some(val =>
                String(val).toLowerCase().includes(lowerQuery)
            );
        });
    }, [data, searchQuery]);

    // 2. Delete Data
    const handleDelete = async (id) => {
        const config = TAB_CONFIG[activeTab];
        if (!window.confirm(`Are you sure you want to delete item #${id}?`)) return;

        try {
            await API.deleteItem(config.endpoint, id);
            setData(prev => prev.filter(item => item[config.idKey] !== id));
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    // [NEW] Open Modal for Create
    const openCreateModal = () => {
        setModalMode('create');
        setFormData({});
        setEditingId(null);
        setIsModalOpen(true);
    };

    // [NEW] Open Modal for Edit
    const openEditModal = (item) => {
        const config = TAB_CONFIG[activeTab];
        setModalMode('edit');
        setFormData({ ...item }); // Pre-fill data
        setEditingId(item[config.idKey]);
        setIsModalOpen(true);
    };

    // Handle Input Change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // [MODIFIED] Submit Handler (Create or Update)
    const handleModalSubmit = async (e) => {
        e.preventDefault();
        const config = TAB_CONFIG[activeTab];
        const payload = { ...formData };

        try {
            if (modalMode === 'create') {
                const newItem = await API.createItem(config.endpoint, payload);
                setData(prev => [...prev, newItem]);
                alert("Created successfully!");
            } else {
                // Update Logic
                const updatedItem = await API.updateItem(config.endpoint, editingId, payload);
                setData(prev => prev.map(item => item[config.idKey] === editingId ? updatedItem : item));
                alert("Updated successfully!");
            }
            setIsModalOpen(false);
            setFormData({});
        } catch (err) {
            alert(`Failed to ${modalMode}: ${err.message}`);
        }
    };

    const renderCell = (item, column) => {
        const value = item[column.key];
        if (column.render) return column.render(value, item);
        return value;
    };

    const getFormColumns = () => {
        const config = TAB_CONFIG[activeTab];
        // Filter out ID columns for Create/Edit forms
        return config.columns.filter(col => col.key !== config.idKey && col.key !== 'id');
    };

    return (
        // [!!] 唯一修改处：将 className="dashboard-container" 改为 "start-screen-container"
        <div className="start-screen-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-title">Enterprise DBMS</div>
                <div className="nav-menu">
                    {Object.keys(TAB_CONFIG).map((key) => (
                        <button
                            key={key}
                            className={`nav-item ${activeTab === key ? 'active' : ''}`}
                            onClick={() => setActiveTab(key)}
                        >
                            <span>{TAB_CONFIG[key].icon}</span>
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <div className="header-section">
                    <div>
                        <h2 className="page-title">{TAB_CONFIG[activeTab].title}</h2>
                        <p style={{color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem'}}>
                            Manage your {activeTab} data efficiently.
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {/* [NEW] Search Bar */}
                        <div className="search-box">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <button className="action-btn refresh" onClick={fetchData}>
                            <span style={{fontSize: '1.2em'}}>↻</span> Refresh
                        </button>
                        <button className="action-btn" onClick={openCreateModal}>
                            + Create New
                        </button>
                    </div>
                </div>

                {loading && <div className="loading-state"><div className="spinner"></div>Syncing Data...</div>}
                {error && <div className="error-state"><span>⚠️</span> {error}</div>}

                {!loading && !error && (
                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                            <tr>
                                {TAB_CONFIG[activeTab].columns.map((col) => (
                                    <th key={col.key}>{col.label}</th>
                                ))}
                                <th>Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {filteredData.length > 0 ? (
                                filteredData.map((item, index) => (
                                    <tr key={item[TAB_CONFIG[activeTab].idKey] || index}>
                                        {TAB_CONFIG[activeTab].columns.map((col) => (
                                            <td key={`${item[TAB_CONFIG[activeTab].idKey]}-${col.key}`}>
                                                {renderCell(item, col)}
                                            </td>
                                        ))}
                                        <td style={{textAlign: 'right', whiteSpace: 'nowrap'}}>
                                            {/* [NEW] Edit Button */}
                                            <button
                                                className="edit-btn"
                                                onClick={() => openEditModal(item)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(item[TAB_CONFIG[activeTab].idKey])}
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={TAB_CONFIG[activeTab].columns.length + 1} style={{textAlign: 'center', padding: '4rem', color: 'var(--text-muted)'}}>
                                        {searchQuery ? 'No matching records found.' : 'No records found.'}
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create/Edit Modal */}
            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-card">
                        <div className="modal-header">
                            <h3>{modalMode === 'create' ? 'Add New' : 'Edit'} {TAB_CONFIG[activeTab].title}</h3>
                            <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>
                        </div>
                        <form onSubmit={handleModalSubmit} className="modal-form">
                            {getFormColumns().map((col) => (
                                <div key={col.key} className="form-group">
                                    <label>{col.label}</label>
                                    <input
                                        type={col.key.includes('date') || col.key.includes('time') ? 'datetime-local' : 'text'}
                                        name={col.key}
                                        value={formData[col.key] || ''}
                                        onChange={handleInputChange}
                                        placeholder={`Enter ${col.label}`}
                                        // Simple validation logic
                                        required={col.key !== 'note' && col.key !== 'email' && col.key !== 'address'}
                                    />
                                </div>
                            ))}
                            <div className="modal-actions">
                                <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                                <button type="submit" className="submit-btn">
                                    {modalMode === 'create' ? 'Create Record' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}