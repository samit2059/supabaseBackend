const connectToMongo = require("./db");
const express = require('express');
const cors = require('cors'); // Import the cors package
const app = express()
const server = require('http').createServer(app);
const io = require('socket.io')(server, { cors: { origin: "*" } });
connectToMongo();
const port = process.env.PORT || 8001;
//use cors middleware
app.use(cors());
// Middleware to parse JSON requests
app.use(express.json());

app.set('view engine', 'ejs');

app.get('/home', (req, res) => {
  res.render('home')
})
app.get('/', (req, res) => {
  res.send('Backend is running')

})
app.get('/users', (req, res) => {
  res.send('Users endpoint is working')

})
// Available Routes 
app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// app.listen(port, () => {
//   console.log(`Example app listening on port http://localhost:${port}`)
// })

server.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})

io.on('connection', (socket) => {
  console.log('User connected : ', socket.id);

  io.disconnect(truek)
})