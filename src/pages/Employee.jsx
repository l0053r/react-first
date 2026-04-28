import { useEffect, useState } from "react"
import './Employee.css'
import useAxiosSecure from "../api/useAxiosSecure";

export default function Employee() {
    const api = useAxiosSecure();

    const [employees, setEmployees] = useState([]);
    const [name, setName] = useState("");
    const [salary, setSalary] = useState("");
    const [editableId, setEditableId] = useState(null);

    useEffect (()=>{
       loadEmployees();
    }, [])
    const loadEmployees = async () => {
        try {
            const response = await api.get("/employee");
            setEmployees(response.data);
        } catch (err){
            console.error(err);
        }
    };

    const handleSubmit = async () => {
        try{
            const data = {name, salary};
            if(editableId !== null){
                await api.put(`/employee/${editableId}`, data);
                setEditableId(null);
            } else {
                await api.post("/employee", data);
            }
            setName("");
            setSalary("");
            loadEmployees();
        } catch (err) {
            console.error(err);
        }
    }
    const handleEdit = (emp) => {
        setName(emp.name);
        setSalary(emp.salary);
        setEditableId(emp.id);
    }
    
    const handleDelete = async (id) => {
        try {
            await api.delete(`/employee/${id}`);
            loadEmployees();
        } catch (err) {
            console.error(err);
        }
    }
    return (
        <>
            <div className="container">
                
                {/* FORM CARD */}
                <div className="card">
                    <h1>Employees Data</h1>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="salary">Salary</label>
                        <input
                            type="number"
                            id="salary"
                            placeholder="Enter Salary"
                            value={salary}
                            onChange={(e) => setSalary(e.target.valueAsNumber)}
                        />
                    </div>

                    <button className="btn" onClick={handleSubmit}>
                        {editableId ? "Update" : "Submit"}
                    </button>
                </div>

                {/* LIST */}
                <div className="card">
                    <ul className="list">
                        {employees.map(emp => (
                            <li key={emp.id}>
                                <span>
                                    {emp.name} - ₹{emp.salary}
                                </span>

                                <div className="action-btns">
                                    <button onClick={() => handleEdit(emp)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(emp.id)}>
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </>
    )
}