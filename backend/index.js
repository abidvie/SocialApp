import express from 'express';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import 'dotenv/config';

const app=express();
const PORT=process.env.PORT;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

console.log("PORT:", process.env.PORT);
app.get('/',(req,res)=>{
    console.log('Hello World');
    res.send('Hello World');
});



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});