import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../Login.css"  

const Dashboard = () => {

    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token")

                const res = await axios.get("http://localhost:3000/api/auth/dashboard", {
                    headers: {
                        Authorization: token
                    }
                })

                setUser(res.data.user)
            } catch (error) {
                navigate("/") // if not authorized
            }
        }

        fetchData()
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("token")
        navigate("/")
    }

    return (
        <div className="login-container">
            <div className="login-box">

                <h1 style={{ marginBottom: "10px" }}>Dashboard</h1>

                {user ? (
                    <>
                        <h3 style={{ marginBottom: "20px", color: "#555" }}>
                            Welcome, {user.email}
                        </h3>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <p>Loading...</p>
                )}

            </div>
        </div>
    )
}

export default Dashboard