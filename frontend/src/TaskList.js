import React, { useState, useEffect } from "react";


export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");
    const [editingId, setEditingId] = useState(null); // Track which task is being edited
    const [editingInput, setEditingInput] = useState("");

    // Fetch tasks
    const fetchTasks = async () => {
        const res = await fetch("http://localhost:5000/tasks");
        const data = await res.json();
        setTasks(data);
    };

    // Add task
    const addTask = async () => {
        if (!input) return;
        await fetch("http://localhost:5000/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: input }),
        });
        setInput("");
        fetchTasks();
    };

    // Delete task
    const deleteTask = async (id) => {
        await fetch(`http://localhost:5000/tasks/${id}`, {
            method: "DELETE",
        });
        fetchTasks();
    };

    // Start editing
    const startEdit = (task) => {
        setEditingId(task.id);
        setEditingInput(task.name);
    };

    // Submit edit
    const submitEdit = async (id) => {
        await fetch(`http://localhost:5000/tasks/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: editingInput }),
        });
        setEditingId(null);
        setEditingInput("");
        fetchTasks();
    };

    // Complete task
    const toggleCompletion = async (id) => {
        await fetch(`http://localhost:5000/tasks/${id}/toggle`, {
            method: 'PUT'
    });
        fetchTasks();
    };

    useEffect(() => {
        fetchTasks();
    }, []);
    

    return (
        <div>
            <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="New task"
                className="newtask-input"
            />
            <button className="add" onClick={addTask}>Add</button>

            <ul>
                {tasks.map((task) => (
                    <li key={task.id} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                        <input
                            type="checkbox"
                            checked={task.completed ? true : false}
                            onChange={() => toggleCompletion(task.id)}
                            className="task-checkbox"
                        />
                                                                                           
                                    
                                
                        {editingId === task.id ? (
                            <>
                                <input
                                    value={editingInput}
                                    onChange={(e) => setEditingInput(e.target.value)}
                                    className="edit-input"
                                />
                                <div className="btn-sep">
                                    <button  className="save" onClick={() => submitEdit(task.id)}>Save</button>
                                    <button  className="cancel" onClick={() => setEditingId(null)}>Cancel</button>
                                </div>
                            </>
                        ) : (
                            
                            <>
                                <span className="task-name">{task.name}</span>
                                <div className="btn-sep">
                                    <button  className="edit" onClick={() => startEdit(task)}>Edit</button>
                                    <button  className="delete" onClick={() => deleteTask(task.id)}>Delete</button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}