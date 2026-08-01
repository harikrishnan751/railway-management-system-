const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/railsafe_db');
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database Error] ${error.message}`);
    // Non-zero exit is avoided to allow server mock mode fallback if mongo isn't local
    console.warn('[Database] Continuing in standalone mode / mock server fallback...');
  }
};

module.exports = connectDB;
