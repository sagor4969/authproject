import React, { useState } from 'react'
import "./Login.css"

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true)
      const res = await LoginUser({ email, password })
      localStorage.setItem("token", res.token);

      setMessage(res.message || " ✅ Login successfull");

      setEmail("");
      setPassword("");
      setMessage("");

    } catch (err) {
      setMessage(err.message || "server error");
    }
    finally {
      setLoading(false)
    }
  }
  return (
    <div className='login-page'>
      <div className='login-container'>
        <h2>Login</h2>
        {message && <p className='login-message'>{message}</p>}

        <form onSubmit={handleLogin}>
          <label htmlFor='email'>Email</label>
          <input
            type='email'
            placeholder='Enter your Email'
            value={email}
            id='email'
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor='pws'>password</label>
          <input
            type='password'
            placeholder='Enter your password'
            value={password}
            id='pws'
            onChange={(e) => setPassword(e.target.value)}
          />

          <button disabled={loading}>
            {loading ? "loggin" :" login"}
          </button>
        </form>

      </div>

    </div>
  )
}

export default Login