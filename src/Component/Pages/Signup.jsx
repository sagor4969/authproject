import React, { useState } from 'react'
import "./Signup.css"
import {SignupUser} from "../ServicePage/Service"

const Signup = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState('');
  const [confirmpassword, setConfirmpassword] = useState("");
  const [role, setRole] = useState("");
  const [options, setOptions] = useState([]);
  const [designation, setDesignation] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const roleOption = {
    doctor: ["Cardiology", "Gastroenterology", "Neurology"],
    admin: ["HR", "IT support", "finance", "operations"],
    receptionsist: ["Customer Service", "Front Desk"],
  }

  const handleRoleChange = (e) => {
    const SelectedRole = e.target.value;
    setRole(SelectedRole);
    setOptions(roleOption[SelectedRole] || []);
    setDesignation("");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmpassword) {
      setMessage("password do not match")
      return;
    }

    try {
      setLoading(true);

      const res = await SignupUser({
        email,
        password,
        role,
        designation
      })

      setMessage(`✅ ${res.message}`);
      setLoading(false);

      setName("");
      setEmail("");
      setPassword("");
      setConfirmpassword("");
      setRole("");
      setOptions([]);
      setDesignation("");

    } catch (err) {
      setMessage(err.message || " server error")
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className='signUp-page'>
      <div className='form-container'>
        <h2>signup</h2>
        {message && <p className='message-title'>{message}</p>}

        <form onSubmit={handleSubmit}>

          <label htmlFor='name'>Name</label>
          <input
            type='text'
            placeholder='Enter Your Name'
            value={name}
            id='name'
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor='email'>Email</label>
          <input
            type='email'
            placeholder='Enter Your Email'
            value={email}
            id='email'
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor='passwprd'>Password</label>
          <input
            type='password'
            placeholder='Enter  Your password'
            value={password}
            id='password'
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label htmlFor='pws'>Confirmpassword</label>
          <input
            type='password'
            placeholder='Enter Your confirmPassword'
            value={confirmpassword}
            id='pws'
            onChange={(e) => setConfirmpassword(e.target.value)}
            required
          />

          <select value={role} onChange={handleRoleChange} required>
            <option value="">Select your options</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
            <option value="receptionsist">Receptionsist</option>
          </select>

          {options.length > 0 && (
            <select value={designation} onChange={(e) => setDesignation(e.target.value)} required>
              <option value="">Select an Option</option>
              {options.map((item, index) => (
                <option key={index} value={item}>{item}</option>
              ))}
            </select>
          )}

          <button disabled={loading}>
        {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

      </div>

    </div>
  )
}

export default Signup