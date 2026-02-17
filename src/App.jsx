import React from 'react';
import XssVulnerable from './components/XssVulnerable';
import XssSafe from './components/XssSafe';
import TokenLocalStorageDemo from './components/TokenLocalStorageDemo';
import TokenCookieDemo from './components/TokenCookieDemo';

export default function App(){
  return (
    <div style={{ fontFamily: 'system-ui', padding: 18 }}>
      <h1>Práctica de Seguridad Frontend (XSS / LocalStorage / HttpOnly / CSP)</h1>
      <p style={{ color: '#555' }}>Use esta app localmente para experimentar. Página contiene 3 demos separados.</p>
      <hr/>
      <h2>1) Demo vulnerable (XSS)</h2>
      <XssVulnerable />
      <hr/>
      <h2>2) Demo seguro</h2>
      <XssSafe />
      <hr/>
      <h2>3) Tokens: LocalStorage vs HttpOnly Cookie</h2>
      <TokenLocalStorageDemo />
      <TokenCookieDemo />
      <hr/>
      <p style={{ color: '#666', fontSize: 13 }}>Nota: el servidor de ejemplo (Express) muestra cómo setear HttpOnly cookie. Ejecuta `npm run start:server` en otra terminal.</p>
    </div>
  )
}
