import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const submit = async () => {
        try {
            await api.post("/auth/register", form);
            navigate("/login");
        } catch (e) {
            setError(e.response?.data?.message || "Error");
        }
    };

    return (
        <div>
            <h2>Register</h2>
            <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
            <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
            <button onClick={submit}>Register</button>
            {error && <p>{error}</p>}
        </div>
    );
}
