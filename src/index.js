import express from 'express';
import 'dotenv/config';
import cors from 'cors';

const app = express();

// use CORS middleware to allow cross-origin requests
app.use(cors());
// use express.json() middleware to parse JSON request bodies
app.use(express.json());
// use express.urlencoded() middleware to parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 7001;

app.get('/', (req, res) => {
  res.send('Hello, World! Welcome to my AWS Node.js deployment!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});