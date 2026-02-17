import express from 'express';
import cookieParser from 'cookie-parser';
const app = express();
app.use(express.json());
app.use(cookieParser());

app.post('/login-cookie', (req, res) => {
  // In a real app authenticate user. Here we just set a HttpOnly cookie.
  res.cookie('session_token', 'secure-token-' + Math.random().toString(36).slice(2), {
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // set true if using HTTPS
    maxAge: 1000 * 60 * 60
  });
  res.json({ ok: true, note: 'Cookie HttpOnly establecida por el servidor' });
});

app.get('/whoami', (req, res) => {
  // This endpoint cannot read HttpOnly cookie from JS, but server can access it on requests
  res.json({ cookies: req.cookies || {} });
});

app.listen(4000, ()=> console.log('Server listening on http://localhost:4000'));

