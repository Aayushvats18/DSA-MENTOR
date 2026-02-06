const http = require('http');
const data = JSON.stringify({ prompt: 'test', history: [] });
const options = { hostname: 'localhost', port: 3000, path: '/api/chat', method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } };
const req = http.request(options, (res) => {
  console.log('status', res.statusCode);
  console.log('headers', res.headers);
  let b = '';
  res.on('data', c => b += c);
  res.on('end', () => {
    console.log('body', b);
  });
});
req.on('error', e => console.error('err', e));
req.write(data);
req.end();
