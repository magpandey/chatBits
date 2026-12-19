import mongoose, { mongo } from "mongoose"

const connectDb = async() => {
    try{
        const connectInstance = await mongoose.connect(process.env.DB_URI);
        console.log(`Database successfully connected ${connectInstance}`);
    }catch(error){
        console.error(error);
    }
}



export {connectDb}