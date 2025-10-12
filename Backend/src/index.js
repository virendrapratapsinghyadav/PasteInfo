import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'


dotenv.config();

const app = express();
const port  = process.env.PORT;

app.use(cors());
app.use(express.json({limit:'16kb'}))
app.use(express.urlencoded({extended:true, limit:'16kb'}))


app.listen(port || 8080,()=>{
    console.log(`Server is connected to PORT http://localhost:${PORT}`)
})


