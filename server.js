const express = require('express');
const PORT = 4040;
const app = express()
const cors = require('cors')
const pool = require('./db')

app.use(express.json())
app.use(cors('*'));

app.post('/api/add-products', async (req, res) => {
    try {
        const { name, price } = req.body;
        
        // Validate input
        if (!name || price === undefined) {
            return res.status(400).json({ error: 'Name and price are required' });
        }
        
        // Insert product and return all products
        const insertResult = await pool.query(
            'INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *',
            [name, price]
        );
        
        // Get all products to return
        const allProducts = await pool.query('SELECT * FROM products ORDER BY id');
        res.json(allProducts.rows);
        
        console.log('New product added:', insertResult.rows[0]);
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: err.message });
    }
});

app.delete("/api/delete-product/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const exists = products.find(product => product.id === id);
    if(!exists) {
        return res.status(404).json({message: "Product not found"})
    }
    products = products.filter(product => product.id !== id);
    res.json(products);

})