const express = require("express");
const os = require("os");

const app = express();
app.use(express.json());
app.use(express.static("public"));

// Simpan jumlah request (simulasi monitoring)
let totalRequests = 0;

/**
 * Endpoint utama
 * Mensimulasikan aplikasi backend cloud
 */
app.get("/", async (req, res) => {
  totalRequests++;

  // simulasi proses berat (50–200 ms)
  const delay = Math.floor(Math.random() * 150) + 50;
  await new Promise(resolve => setTimeout(resolve, delay));

  res.status(200).json({
    message: "Scalable Cloud Backend Service",
    status: "OK",
    hostname: os.hostname(),
    platform: process.platform,
    cpuCores: os.cpus().length,
    totalRequestsHandled: totalRequests,
    responseDelayMs: delay,
    timestamp: new Date().toISOString()
  });
});

/**
 * Health check endpoint
 * Digunakan load balancer / cloud platform
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    uptimeSeconds: process.uptime(),
    memoryUsageMB: {
      rss: Math.round(process.memoryUsage().rss / 1024 / 1024),
      heapUsed: Math.round(process.memoryUsage().heapUsed / 1024 / 1024)
    }
  });
});

/**
 * Endpoint simulasi error (untuk reliability test)
 */
app.get("/simulate-failure", (req, res) => {
  res.status(500).json({
    error: "Simulated server failure",
    message: "This endpoint is used to test system reliability"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
