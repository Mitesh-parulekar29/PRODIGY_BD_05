

const connectDB = async()=>
{
    try{
        
        console.log("MongoDB connected sucessfully..!!")
    }catch(error)
    {
        console.log("MongoDB Connection failed: ", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;