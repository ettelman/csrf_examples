const express = require('express');
const session = require('express-session');
const csrf = require('csurf');

const app = express();


app.use(session({
  secret: 'hemligt',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true, sameSite: 'strict', httpOnly: true  } 
}));

// referer och origin headers
app.use((req, res, next) => {
    const allowedOrigins = ['http://example.com']; // här kan man lista accepterade ursprung
    const origin = req.headers.origin;
    const referer = req.headers.referer;
  
    if ((origin && allowedOrigins.includes(origin)) || (referer && allowedOrigins.some(allowedOrigin => referer.startsWith(allowedOrigin)))) {
      next();
    } else {
      res.status(403).send('Ogiltig origin eller referer');
    }
  });


// Aktivera CSRF-skydd
app.use(csrf());

// Middleware som gör CSRF-token tillgänglig i templates
app.use(function (req, res, next) {
  res.locals.csrfToken = req.csrfToken();
  next();
});

app.get('/form', (req, res) => {
  res.send(`<form action="/post" method="POST">
              <input type="hidden" name="csrf" value="${res.locals.csrfToken}">
              <button type="submit">Skicka</button>
            </form>`);
});

app.post('/post', (req, res) => {
  // någonting här kanske
});

app.listen(3000, () => console.log('Server körs på port 3000'));

