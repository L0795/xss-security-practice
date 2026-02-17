import React, { useState } from 'react';

export default function TokenLocalStorageDemo(){
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [log, setLog] = useState([]);

  function loginStore(){
    const t = 'token-local-' + Math.random().toString(36).slice(2);
    localStorage.setItem('token', t);
    setToken(t);
    setLog(l => [...l, 'Token guardado en localStorage: '+t]);
  }

  function showTokenJS(){
    // This simulates malicious JS reading localStorage
    const stolen = localStorage.getItem('token');
    setLog(l => [...l, 'Malicious script read localStorage token: '+stolen]);
  }

  function clearToken(){
    localStorage.removeItem('token');
    setToken('');
    setLog(l => [...l, 'Token eliminado']);
  }

  return (
    <div style={{ display:'flex', gap:12 }}>
      <div style={{ flex:1 }}>
        <p>Este flujo guarda token en <b>localStorage</b>. Si ocurre XSS, un script puede leerlo.</p>
        <div style={{ display:'flex', gap:8 }}>
          <button onClick={loginStore}>Login (guardar token)</button>
          <button onClick={showTokenJS}>Simular script malicioso (leer token)</button>
          <button onClick={clearToken}>Clear</button>
        </div>
        <div style={{ marginTop:8 }}><b>Token actual:</b> {token || <i>vacío</i>}</div>
        <div style={{ marginTop:8 }}>
          <b>Log:</b>
          <ul>
            {log.map((x,i)=><li key={i} style={{ fontSize:13 }}>{x}</li>)}
          </ul>
        </div>
      </div>
      <div style={{ width:260 }}>
        <b>Discusión:</b>
        <p className="muted">Si un atacante ejecuta JS en la página, puede leer localStorage y robar tokens.</p>
      </div>
    </div>
  )
}
