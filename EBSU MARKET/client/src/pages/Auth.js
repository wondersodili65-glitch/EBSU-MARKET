import React, { useState } from 'react';
import axios from 'axios';

function Auth({ setToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('buyer');

  const submit = async (e) => {
    e.preventDefault();
    const url = `/api/auth/${isRegister ? 'register' : 'login'}`;
    const payload = { email, password };
    if (isRegister) payload.name = name;
    if (isRegister) payload.role = role;
    const res = await axios.post(url, payload);
    setToken(res.data.token);
  };

  return (
    <div>
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      <form onSubmit={submit}>
        {isRegister && (
          <div>
            <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        )}
        <div>
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {isRegister && (
          <div>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          </div>
        )}
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>
      <button onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Have an account? Login' : 'New user? Register'}
      </button>
    </div>
  );
}

export default Auth;