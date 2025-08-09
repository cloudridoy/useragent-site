export default function handler(req, res) {
  const ua = req.headers['user-agent'] || 'Unknown';
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'Unknown';
  const time = new Date().toISOString();

  console.log(`User-Agent: ${ua} | IP: ${ip} | Time: ${time}`);

  res.status(200).json({ message: 'User-Agent logged', ua, ip, time });
}