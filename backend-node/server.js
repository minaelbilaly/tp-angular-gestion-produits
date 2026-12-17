// Backend de test (sans dépendance) : même API que le backend Spring Boot, port 8083.
const http = require('http');

let products = [
  { id: 1, name: 'Ordinateur Portable', price: 1300, selected: true },
  { id: 2, name: 'Imprimante Multifonction', price: 300, selected: false },
  { id: 3, name: 'Smartphone 5G', price: 800, selected: true }
];
let nextId = 4;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json', ...CORS });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); } catch { resolve({}); }
    });
  });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const m = url.pathname.match(/^\/products(?:\/(\d+))?\/?$/);
  if (req.method === 'OPTIONS') return send(res, 204);   // requête preflight CORS
  if (!m) return send(res, 404, { error: 'Not found' });
  const id = m[1] ? Number(m[1]) : null;

  if (req.method === 'GET' && id === null) return send(res, 200, products);
  if (req.method === 'GET') {
    const p = products.find((x) => x.id === id);
    return p ? send(res, 200, p) : send(res, 404, { error: 'Not found' });
  }
  if (req.method === 'POST' && id === null) {
    const b = await readBody(req);
    const p = { id: nextId++, name: String(b.name ?? ''), price: Number(b.price ?? 0), selected: !!b.selected };
    products.push(p);
    return send(res, 201, p);
  }
  if ((req.method === 'PUT' || req.method === 'PATCH') && id !== null) {
    const i = products.findIndex((x) => x.id === id);
    if (i < 0) return send(res, 404, { error: 'Not found' });
    const b = await readBody(req);
    products[i] = { ...products[i], ...b, id };
    return send(res, 200, products[i]);
  }
  if (req.method === 'DELETE' && id !== null) {
    products = products.filter((x) => x.id !== id);
    return send(res, 204);
  }
  send(res, 405, { error: 'Method not allowed' });
}).listen(8083, () => console.log('API produits sur http://localhost:8083/products'));
