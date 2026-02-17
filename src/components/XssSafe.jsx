import React, { useState } from 'react';

export default function XssSafe(){
  const [input, setInput] = useState('');
  return (
    <div style={{ display:'flex', gap:12 }}>
      <div style={{ flex:1 }}>
        <label>Escribe HTML (render seguro):</label>
        <textarea value={input} onChange={e=>setInput(e.target.value)} style={{ width:'100%', height:100 }} />
        <div style={{ marginTop:8 }}><b>Render (escapado):</b></div>
        <div style={{ border:'1px solid #ddd', padding:8 }}>{input}</div>
      </div>
      <div style={{ width:260 }}>
        <b>Explicación:</b>
        <p className="muted">React renderiza texto escapado por defecto, por eso el script no se ejecuta.</p>
      </div>
    </div>
  )
}
