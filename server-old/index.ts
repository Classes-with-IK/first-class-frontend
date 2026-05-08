// server/index.ts
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

app.use(cors());
app.use(express.json());

// Database initialization
let db: any;

async function initializeDb() {
  db = await open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });

  // Create tables
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      firstName TEXT,
      lastName TEXT,
      phone TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS wishlists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      orderNumber TEXT UNIQUE NOT NULL,
      status TEXT DEFAULT 'pending',
      totalAmount REAL NOT NULL,
      shippingAddress TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      productName TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (orderId) REFERENCES orders(id)
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      originalPrice REAL,
      image TEXT,
      description TEXT,
      stock INTEGER DEFAULT 0,
      isNew BOOLEAN DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed sample products if empty
  const productCount = await db.get('SELECT COUNT(*) as count FROM products');
  if (productCount.count === 0) {
    await seedProducts();
  }
}

async function seedProducts() {
  const products = [
    { name: 'Long-sleeve Dress with Front Rush', category: 'Dress', price: 20000, originalPrice: 25000, image: '/images/product-black-dress.jpg', description: 'Elegant long-sleeve dress', stock: 10, isNew: false },
    { name: 'Pink Slash Neck Bodycon Dress', category: 'Dress', price: 22500, originalPrice: 25000, image: '/images/product-pink-dress.jpg', description: 'Stunning pink bodycon dress', stock: 15, isNew: false },
    { name: 'Black Short Sleeve And Palazzo Two-Piece', category: 'Two Piece', price: 46000, image: '/images/product-black-two-piece.jpg', description: 'Comfortable two-piece set', stock: 8, isNew: true },
    { name: 'Brown Halterneck Gown', category: 'Gown', price: 30000, image: '/images/product-brown-gown.jpg', description: 'Elegant halterneck gown', stock: 5, isNew: true },
    { name: 'Black Bodycon Dress', category: 'Dress', price: 19500, image: '/images/product-black-dress.jpg', description: 'Classic black bodycon', stock: 20, isNew: true },
    { name: 'Royal Blue Bodycon Dress', category: 'Dress', price: 19500, image: '/images/product-blue-dress.jpg', description: 'Royal blue elegance', stock: 12, isNew: true },
  ];

  for (const product of products) {
    await db.run(
      `INSERT INTO products (name, category, price, originalPrice, image, description, stock, isNew) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [product.name, product.category, product.price, product.originalPrice || null, product.image, product.description, product.stock, product.isNew]
    );
  }
}

// Authentication middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;

    // Check if user exists
    const existingUser = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const result = await db.run(
      'INSERT INTO users (email, password, firstName, lastName, phone) VALUES (?, ?, ?, ?, ?)',
      [email, hashedPassword, firstName, lastName, phone]
    );

    // Generate token
    const token = jwt.sign(
      { userId: result.lastID, email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: result.lastID,
        email,
        firstName,
        lastName,
        phone
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req: any, res) => {
  try {
    const user = await db.get(
      'SELECT id, email, firstName, lastName, phone, createdAt FROM users WHERE id = ?',
      [req.user.userId]
    );
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Wishlist Routes
app.get('/api/wishlist', authenticateToken, async (req: any, res) => {
  try {
    const wishlistItems = await db.all(`
      SELECT w.id, w.createdAt, p.* 
      FROM wishlists w
      JOIN products p ON w.productId = p.id
      WHERE w.userId = ?
      ORDER BY w.createdAt DESC
    `, [req.user.userId]);
    res.json(wishlistItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

app.post('/api/wishlist', authenticateToken, async (req: any, res) => {
  try {
    const { productId } = req.body;
    
    // Check if already in wishlist
    const existing = await db.get(
      'SELECT * FROM wishlists WHERE userId = ? AND productId = ?',
      [req.user.userId, productId]
    );
    
    if (existing) {
      return res.status(400).json({ error: 'Product already in wishlist' });
    }

    await db.run(
      'INSERT INTO wishlists (userId, productId) VALUES (?, ?)',
      [req.user.userId, productId]
    );
    res.status(201).json({ message: 'Added to wishlist' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to wishlist' });
  }
});

app.delete('/api/wishlist/:id', authenticateToken, async (req: any, res) => {
  try {
    await db.run(
      'DELETE FROM wishlists WHERE id = ? AND userId = ?',
      [req.params.id, req.user.userId]
    );
    res.json({ message: 'Removed from wishlist' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove from wishlist' });
  }
});

// Order Routes
app.get('/api/orders', authenticateToken, async (req: any, res) => {
  try {
    const orders = await db.all(`
      SELECT * FROM orders 
      WHERE userId = ? 
      ORDER BY createdAt DESC
    `, [req.user.userId]);

    // Get items for each order
    for (const order of orders) {
      order.items = await db.all(
        'SELECT * FROM order_items WHERE orderId = ?',
        [order.id]
      );
    }

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

app.get('/api/orders/:id', authenticateToken, async (req: any, res) => {
  try {
    const order = await db.get(`
      SELECT * FROM orders 
      WHERE id = ? AND userId = ?
    `, [req.params.id, req.user.userId]);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.items = await db.all(
      'SELECT * FROM order_items WHERE orderId = ?',
      [order.id]
    );

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

app.post('/api/orders', authenticateToken, async (req: any, res) => {
  try {
    const { items, shippingAddress } = req.body;
    
    // Calculate total
    const totalAmount = items.reduce((sum: number, item: any) => 
      sum + (item.price * item.quantity), 0
    );

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
    const result = await db.run(`
      INSERT INTO orders (userId, orderNumber, totalAmount, shippingAddress) 
      VALUES (?, ?, ?, ?)
    `, [req.user.userId, orderNumber, totalAmount, JSON.stringify(shippingAddress)]);

    // Add order items
    for (const item of items) {
      await db.run(`
        INSERT INTO order_items (orderId, productId, productName, quantity, price) 
        VALUES (?, ?, ?, ?, ?)
      `, [result.lastID, item.productId, item.productName, item.quantity, item.price]);
    }

    res.status(201).json({
      message: 'Order created successfully',
      orderId: result.lastID,
      orderNumber
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Product Routes
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, limit = 20, offset = 0 } = req.query;
    let query = 'SELECT * FROM products WHERE 1=1';
    const params: any[] = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY createdAt DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const products = await db.all(query, params);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await db.get('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Initialize and start server
initializeDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});