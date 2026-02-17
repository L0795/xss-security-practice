import React, { useState } from 'react';

export default function TokenCookieDemo(){
  const [info, setInfo] = useState('No login yet');
  async function loginCookie(){
    try{
      const res = await fetch('http://localhost:4000/login-cookie', { method: 'POST', credentials: 'include' });
      const body = await res.json();
      setInfo('Server set cookie (HttpOnly). Response body: ' + JSON.stringify(body));
    }catch(e){
      setInfo('Error: '+e.message);
    }
  }

  async function readCookieJS(){
    // Attempt to read document.cookie - this will not include HttpOnly cookies set by server
    setInfo('document.cookie = ' + document.cookie);
  }

  return (
    <div style={{ display:'flex', gap:12 }}>
      <div style={{ flex:1 }}>
        <p>Este flujo solicita al servidor que establezca una <b>cookie HttpOnly</b>. Si el servidor la establece correctamente, JavaScript no podrá leerla.</p>
        <div style={{ display:'flex', gap:8 }}>
          <button onClick={loginCookie}>Login (server sets HttpOnly cookie)</button>
          <button onClick={readCookieJS}>Intentar leer cookies desde JS</button>
        </div>
        <div style={{ marginTop:8 }}><b>Info:</b> {info}</div>
      </div>
      <div style={{ width:260 }}>
        <b>Notas:</b>
        <ol>
          <li>Para que esto funcione necesitas ejecutar el servidor ejemplo: <code>npm run start:server</code></li>
          <li>El servidor debe estar en <code>http://localhost:4000</code> y responder con Set-Cookie HttpOnly</li>
        </ol>
      </div>
    </div>
  )
}
