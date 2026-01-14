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
app.get("/form", (req, res) => {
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
