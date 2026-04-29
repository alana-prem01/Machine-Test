import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import "../Login.css"   

const SignUp = () => {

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
            await axios.post("http://localhost:3000/api/auth/register", form)
            navigate("/")
        } catch (error) {
            setError(error.response?.data?.message || "Signup failed")
        }
    }

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Create Account</h2>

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

                    <button type="submit">Sign Up</button>
                </form>

                <p>
                    Already have an account? <Link to="/">Login</Link>
                </p>
            </div>
        </div>
    )
}

export default SignUp