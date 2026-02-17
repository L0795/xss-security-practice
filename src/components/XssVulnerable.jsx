import React, { useState } from 'react';

export default function XssVulnerable(){
  const [input, setInput] = useState('');
  return (
    <div style={{ display:'flex', gap:12 }}>
      <div style={{ flex:1 }}>
        <label>Escribe HTML (demo vulnerable):</label>
        <textarea value={input} onChange={e=>setInput(e.target.value)} style={{ width:'100%', height:100 }} />
        <div style={{ marginTop:8 }}><b>Render (dangerouslySetInnerHTML):</b></div>
        <div style={{ border:'1px solid #ddd', padding:8 }} dangerouslySetInnerHTML={{ __html: input }} />
      </div>
      <div style={{ width:260 }}>
        <b>Instrucciones:</b>
        <ol>
          <li>En el textarea escribe: &lt;script&gt;alert('XSS!')&lt;/script&gt;</li>
          <li>Verás que el alert se ejecuta (esto simula un ataque)</li>
          <li>Discute por qué esto es peligroso</li>
        </ol>
      </div>
    </div>
  )
}
