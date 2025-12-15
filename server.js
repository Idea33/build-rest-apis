const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //Fix for holding post request body 

const PORT = process.env.PORT  || 3000;

// Fake data 
let products = [
    {id: 1, name: 'Ram', price: 100 },
    {id: 2, name: 'CPU Intel I9 Gen14th', price: 700 },
    {id: 3, name: 'Motherboard Asus', price: 300 },
    {id: 4, name: 'SSD Samsung 750W', price: 120 },
    {id: 5, name: 'Power Supp;y 750W', price: 120 },
    {id: 6, name: 'Cooler Master Hyper 212', price: 80},
    {id: 7, name: 'Case NZXT H510', price: 90 },
    {id: 8, name: 'GPU Nvidia RTX 5090', price: 2600 },
];

app.get('/', (req, res) => {
    res.send('Hello, REST APIs!');
});

// Get all products
// Endpoit
app.get('/api/products',(req, res) => {
    res.json(products);
});

// 2: Get product by ID
// Endpoint : GET /api/products/id
app.get('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not dound '});
    }
});

// 3: Create a new product 
// Endpoint: Post /api/products 
// app.post('/api/products', (req, res) => {
//     const newProduct = req.body;
//     // newProduct.id = products.length ? products[products.length - 1].id + 1 : 1;
//     products.push(newProduct);
//     res.status(201),json(newProduct);
// });


app.post('/api/products', (req, res) => {
    const newProduct = req.body;
    newProduct.id = products.length ? products[products.length - 1].id + 1 : 1;
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// 4: Update a product by ID
// Endpoint: PUT /api/products/id
app.put('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        products[productIndex] = { id: productId, ...req.body };
        res.json(products[productIndex]);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }    
});

// 5: Delete a product by ID
// Endpoint: DELETE /api/products/id
app.delete('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId); 
    if (productIndex !== -1) {
        const deletedProduct = products.splice(productIndex, 1);
        res.json(deletedProduct[0]);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }   
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} at http://localhost:${PORT}/` );
});