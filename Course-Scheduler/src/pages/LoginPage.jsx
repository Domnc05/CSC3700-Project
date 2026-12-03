import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AUTH_URL = import.meta.env.VITE_AUTH_URL

function Login() {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await fetch(`${AUTH_URL}/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({userName, password})
        })
        const data = await res.json()
        if (!res.ok) {
            setError(data.error || 'Login failed')
            return
        }
        localStorage.setItem('accessToken', data.accessToken)
        window.location.href = '/'
    }

    return(
        <div className="login">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username</label>
                    <input
                        type="text"
                        value={userName}
                        onChange={e => setUserName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <p className="error">{error}</p>}
                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login;