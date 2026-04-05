const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors()); // This allows your website to connect to this API

mongoose.connect(process.env.MONGO_URI).then(() => console.log("✅ DB Connected"));

const Book = mongoose.model('Book', { title: String, author: String, price: Number, category: String, image: String, description: String });
const Order = mongoose.model('Order', { items: Array, total: Number, address: Object, date: { type: Date, default: Date.now } });

// GET ALL BOOKS
app.get('/api/books', async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

// PLACE ORDER
app.post('/api/orders', async (req, res) => {
    const order = await Order.create(req.body);
    res.status(201).json(order);
});

// ADMIN: ADD BOOK
app.post('/api/books', async (req, res) => {
    const book = await Book.create(req.body);
    res.status(201).json(book);
});

app.listen(process.env.PORT || 5000, () => console.log("🚀 Server Running"));
