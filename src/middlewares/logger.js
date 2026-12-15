export function logger(req, res, next) { // Алдаа 03 засвар: next параметрийг нэмж хүсэлтийг дараагийн middleware/route руу дамжуулах боломжтой болгосон[cite: 7]
  console.log(req.method, req.url);
  next(); // Алдаа 03 засвар: next() дуудаж хүсэлтийг гацаахгүйгээр цааш явуулдаг болгосон[cite: 7]
}