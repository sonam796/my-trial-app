const express = require('express');
const app = express();
app.use(express.json());

const logs = [];
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.type('html').send(`
    <h2>Event Receiver Dry Run</h2>
    <button onclick="sendTest()">Send Test Event</button>
    <pre id="out"></pre>
    <script>
      async function sendTest() {
        const r = await fetch('/webhook', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ event: 'order.paid', at: new Date().toISOString() })
        });
        const data = await r.json();
        document.getElementById('out').textContent = JSON.stringify(data, null, 2);
      }
    </script>
  `);
});

app.post('/webhook', (req, res) => {
  const entry = { id: logs.length + 1, body: req.body, receivedAt: new Date().toISOString() };
  logs.push(entry);
  res.json({ ok: true, total: logs.length, entry });
});

app.get('/logs', (req, res) => res.json(logs));

app.listen(PORT, () => console.log('Running on ' + PORT));