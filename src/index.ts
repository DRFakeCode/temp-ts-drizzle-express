import express from 'express';
import type { Request, Response, ErrorRequestHandler } from 'express';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Health check (no DB)
app.get('/health', (req: Request, res: Response) => {
  res.json({ message: 'Server is healthy!' });
});

// Global error handler
const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
};
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
