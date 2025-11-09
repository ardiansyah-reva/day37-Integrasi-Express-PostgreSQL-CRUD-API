import express from 'express';
import dotenv from 'dotenv';
import users from './routes/users.js'; // import router
import products from './routes/products.js'; // import router


dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Port
const PORT = process.env.PORT || 8000;

// Route test
app.get('/', (req, res) => {
  res.send('🚀 Server is running successfully!');
});

// Gunakan route dari folder routes
app.use('/users', users);
app.use('/products', products); 

// Jalankan server
app.listen(PORT, 'localhost', () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
