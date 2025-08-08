const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://127.0.0.1:27017/productsDB')
.then(async () => {
    await Product.insertMany([
        { name: 'Laptop', price: 60000, category: 'Electronics', image: 'https://via.placeholder.com/150' },
        { name: 'Shoes', price: 3000, category: 'Footwear', image: 'https://via.placeholder.com/150' },
        { name: 'Shirt', price: 1500, category: 'Clothing', image: 'https://via.placeholder.com/150' },
        { name: 'Mobile Phone', price: 20000, category: 'Electronics', image: 'https://via.placeholder.com/150' },
    ]);
    console.log('✅ Sample products inserted');
    process.exit();
})
.catch((err) => console.log(err));
