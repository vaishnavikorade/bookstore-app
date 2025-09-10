const express = require('express');
const cors = require('cors');
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes'); 
const cartRoutes = require('./routes/cartRoutes'); 
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes=require('./routes/adminRoutes');


const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

const path=require('path');
app.use('/uploads',express.static(path.join(__dirname,'uploads')));

const {connectDB}=require('./config/db');
connectDB();

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes); 
app.use('/api/cart', cartRoutes);
app.use('/api/orders',orderRoutes);
app.use('/api/admin',adminRoutes);

app.get('/', (req, res) => {
  res.send('Bookstore API is running!');
});


app.listen(5000,()=>{
  console.log("Server is running on port number 5000");
});