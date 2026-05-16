

const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const mongoose = require('mongoose')

const app = express()
const PORT = 3001

app.use(cors())
app.use(bodyParser.json())

mongoose.connect('mongodb://localhost:27017/auth-demo', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log(' Connected to MongoDB'))
  .catch(err => console.error(' MongoDB connection error:', err))


const User = mongoose.model('User', new mongoose.Schema({
  email: String,
  password: String
}))


app.post('/signup', async (req, res) => {
  const { email, password } = req.body

  const exists = await User.findOne({ email })
  if (exists) {
    return res.status(400).json({ message: 'User already exists' })
  }

  const user = new User({ email, password })
  await user.save()

  res.status(200).json({ token: 'fake-token-for-' + email })
  localStorage.setItem("userId", this.email); 
  this.$router.push('/');
})


app.post('/login', async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email, password })
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  res.status(200).json({ token: 'fake-token-for-' + email })
  localStorage.setItem("userId", this.email); 
  this.$router.push('/');
})

app.listen(PORT, () => {
  console.log(`Auth server running at http://localhost:${PORT}`)
})
