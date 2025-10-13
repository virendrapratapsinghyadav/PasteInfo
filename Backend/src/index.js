import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { connectDB } from './db/db.js';


const app = express();
const PORT = process.env.PORT || 8000 ;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true, limit:'16kb'}));
app.use(cookieParser());

connectDB()
.then(()=>{
    app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})
})
.catch((err)=>{
    console.log(err);
})

app.get('/',(req, res)=>{
    res.send('GET request received');
})



