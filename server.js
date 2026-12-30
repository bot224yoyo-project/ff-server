const http = require('http');
const { WebSocketServer } = require('ws');
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok', server: 'ff-custom' }));
});

const wss = new WebSocketServer({ server });
wss.on('connection', (ws) => {
  ws.on('message', (data) => {
    let msg;
    try { msg = JSON.parse(data.toString()); } catch { return; }
    // Echo lại để client không bị timeout, thay bằng logic thật sau
    ws.send(JSON.stringify({ type: 'ack', echo: msg }));
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Server chạy trên port ' + PORT);
});
