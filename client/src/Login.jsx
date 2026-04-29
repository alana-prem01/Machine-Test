import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"
import "../Login.css"

const Login = () => {

    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.email || !form.password) {
            return setError("Email and Password required")
        }

        try {
            const res = await axios.post("http://localhost:3000/api/auth/login", form)
            localStorage.setItem("token", res.data.token)
            navigate("/dashboard")
        } catch (error) {
            setError(error.response?.data?.message || "Login failed")
        }
    }

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Welcome Back</h2>

                {error && <p className="error">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <button type="submit">Login</button>
                </form>

                <p>
                    New User? <Link to="/signup">Create account</Link>
                </p>
            </div>
        </div>
    )
}

export default Login