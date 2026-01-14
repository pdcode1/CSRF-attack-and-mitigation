Os tokens CSRF **garantem que as solicitações se originem da sessão legítima do usuário** e não de um site externo.

```html
<input type="hidden" name="_csrf" value="123456abcdef" />
```

**Código de backend para gerar e validar tokens CSRF (exemplo com Node.js e Express):**

```javascript
const express = require("express");
const csrf = require("csurf");
const session = require("express-session");
const app = express();
app.use(express.urlencoded({ extended: false }));
// Setup session and CSRF protection
app.use(
  session({ secret: "secret-key", resave: false, saveUninitialized: true })
);
app.use(csrf());
app.get("/transfer", (req, res) => {
  res.send(`
        <form action="/transfer" method="POST">
            <input type="hidden" name="_csrf" value="${req.csrfToken()}">
            <label>Amount: <input type="text" name="amount" id="amount"></label>
<label>To Account: <input type="text" name="toAccount" id="toAccount"></label>
            <button type="submit">Transfer</button>
        </form>
    `);
});
app.post("/transfer", (req, res) => {
  res.send(
    `Transferred $${req.body.amount} to ${req.body.toAccount} (CSRF Protected)`
  );
});
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
```

**Por que isso é seguro?**

- O servidor **gera um token CSRF exclusivo** para cada sessão.
- Quando uma solicitação é feita, o servidor **valida o token** antes de processá-la.
- Um **atacante não consegue adivinhar ou reutilizar o token** , o que impede solicitações não autorizadas.

Os cookies SameSite impedem que o navegador **envie cookies de sessão** com solicitações entre sites diferentes, bloqueando ataques CSRF.

**Defina o cookie de sessão com o atributo SameSite no Express:**

```jsx
app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { sameSite: "Strict" }, // Prevents cookies from being sent in cross-site requests
  })
);
```

**Por que isso é seguro?**

- **O parâmetro SameSite=Strict** garante que os cookies **sejam enviados apenas ao navegar diretamente** a partir do mesmo site.
- Mesmo que um atacante engane um usuário para que clique em um link malicioso, o navegador **não enviará cookies de autenticação** , impedindo ações não autorizadas.
