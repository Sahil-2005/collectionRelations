const mongoose = require('mongoose');

// const mongoURI = 'mongodb://bztech404:UXh44HexRamOVCSC@ac-xf5kuu1-shard-00-00.kxieenj.mongodb.net:27017,ac-xf5kuu1-shard-00-01.kxieenj.mongodb.net:27017,ac-xf5kuu1-shard-00-02.kxieenj.mongodb.net:27017/dev?ssl=true&replicaSet=atlas-ws6uxa-shard-0&authSource=admin&retryWrites=true&w=majority'; 
const mongoURI = 'mongodb://localhost:27017/mydatabase'; // Local MongoDB URI
async function connectDB() {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB is connected successfully.');
  } catch (err) {
    console.error(err.message);
  }
}

connectDB();
