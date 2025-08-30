import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'), // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to RestockPing Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Supabase connection test route
app.get('/test-supabase', async (req, res) => {
  try {
    // Import Supabase client dynamically to avoid startup errors
    const { supabase } = await import('./config/supabase');
    
    // Test the connection by making a simple query
    const { data, error } = await supabase
      .from('users')
      .select('count')
      .limit(1);

    if (error) {
      // If table doesn't exist, that's okay - we're just testing connection
      if (error.code === '42P01') { // Table doesn't exist
        return res.json({
          success: true,
          message: 'Supabase connection successful!',
          status: 'connected',
          note: 'Table "users" does not exist yet - this is normal for new projects',
          timestamp: new Date().toISOString()
        });
      }
      
      return res.status(500).json({
        success: false,
        message: 'Supabase connection failed',
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      message: 'Supabase connection successful!',
      status: 'connected',
      data: data,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Supabase connection test error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to test Supabase connection',
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.originalUrl} not found`,
      code: 'NOT_FOUND'
    },
    timestamp: new Date().toISOString(),
    path: req.path
  });
});

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    error: {
      message: process.env.NODE_ENV === 'production' && statusCode === 500 
        ? 'Internal Server Error' 
        : message
    },
    timestamp: new Date().toISOString(),
    path: req.path
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API running at: http://localhost:${PORT}`);
  console.log(`🔌 Supabase test: http://localhost:${PORT}/test-supabase`);
});

export default app;
