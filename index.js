import express from 'express'
import dotenv from 'dotenv'



const app = express()

app.get('/login', (req, res) => {
  res.send('this is login page')
})

app.listen(3000)
dotenv.config({ path: '/custom/path/to/.env' })
