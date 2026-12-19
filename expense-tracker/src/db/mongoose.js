const mongoose = require('mongoose')

mongoose
  .connect('mongodb+srv://ziadmetwaly2_db_user:Zn0JwxGyf0vTRjHk@cluster0.xkgr1se.mongodb.net/expense-tracker')
  .then(() => console.log('Connected to MongoDB'))
  .catch((e) => console.log('MongoDB connection error:', e.message))
