import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Kích hoạt dotenv
dotenv.config();

const app = express();

// Middlewares cơ bản
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Route kiểm tra sức khỏe hệ thống (Health Check)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend API is up and running!',
    timestamp: new Date()
  });
});

// Bắt lỗi 404 cho các Route không tồn tại
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API Route Not Found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});