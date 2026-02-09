import express from 'express';
import dotenv from 'dotenv';
import { conectDB } from './config/db.config.js';

dotenv.config();


const app = express();




app.get('/', (req, res) => {
    res.send ('api running on localhost 5500')


})


app.listen(5500, ()=> {
    console.log ("api running on port 5500")

    conectDB();
})
