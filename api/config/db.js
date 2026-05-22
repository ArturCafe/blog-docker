import 'dotenv/config';
import mongoose from 'mongoose';

const connectDB = async () => {
  mongoose.set("strictQuery", false);
  try {
    // Используем переменную окружения, либо точную строку с логином, паролем и базой admin
const dbUri = 'mongodb://root:example@mongodb:27017/test?authSource=admin';
    const conn = await mongoose.connect(dbUri, {


      monitorCommands: true // Помогает предотвратить некоторые ошибки совместимости wire version
    });

    console.log(`Connected To Mongodb Database ${conn.connection.host}`);
  } catch (error) {
    console.log(`Error in Mongodb ${error}`);
  }
};

export default connectDB;

