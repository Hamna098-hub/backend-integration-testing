import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cors from "cors";
import bodyParser from "body-parser";
import express from "express";
import dotenv from "dotenv";
import AppDataSource from "./src/config/data-source.js";
import itemroutes from "./src/routes/itemroutes.js";
dotenv.config();

const app=express();
app.use(cors());
app.use(bodyParser.json());
app.use("/items",itemroutes);
const PORT=process.env.PORT|| 3000;
app.use(express.json());
app.get("/",(req,res)=>{
    res.send("server is running");
});
AppDataSource.initialize()
.then(()=>{
    console.log("datbase connected successfully");
    const userRepository=AppDataSource.getRepository("User");
    app.post("/users",async (req,res)=> {
        try{
            const{name,email,age}=req.body;
            const newUser=userRepository.create({
                name,
                email,
                age
            });
            const savedUser=await userRepository.save(newUser);
            res.status(201).json(savedUser);

        }
        catch(error)
        {
            res.status(500).json({
                message:"error creating user",
                error:error.message
            });

        }

    });
    app.get("/users",async (req,res)=>{
        try{
            const users=await userRepository.find();
            res.json(users);

        }
        catch(error)
        {
            res.status(500).json({
                message:"error fetching user",
                error:error.message
            });
         }
    });
    app.post("/register",async (req,res)=>{
    try{
    const {name,email,password,age}=req.body;
    if(!name||!email||!password)
    {
        return res.status(400).json({message:"email,password and name are requires"});
    }
    const existinguser= await userRepository.findOneBy({email});
    if(existinguser)
    {
    return res.status(400).json({message:"email already exist"});
    }

const hashedPAssword=await bcrypt.hash(password,10);
const newUser=userRepository.create({
    name,
    email,
    password:hashedPAssword,
    age
});
const savedUser=await userRepository.save(newUser);
const { password: _pw, ...safeUser } = savedUser;
        return res.status(201).json({
            message:"User registered successfuly",
            user:safeUser,
    });
}
catch(error)
{
    return res.status(500).json({ message: "error registering user", error: error.message }); 
}
    }
);
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const user = await userRepository.findOneBy({ email });
    if (!user || !user.password) {
      return res.status(401).json({ message: "invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "15m" }
    );

    return res.status(200).json({ message: "login successful", token });
  } catch (error) {
    return res.status(500).json({ message: "error logging in", error: error.message });
  }
});
    
    app.get("/users/email/:email",async (req,res)=>{
        try{
            const email=req.params.email;
            const userRepository=AppDataSource.getRepository("User");
            const result=await userRepository.findOneBy({
                email:email
             });
            if(!result){
                return res.status(404).json({
                    message:"user not found"
                });
            }
            return res.status(200).json(result);
        }
        catch(error)
        {
            return res.status(500).json({
                message:"failed to find user",
                error:error.message
            });
        }
        
    });
 app.listen(PORT,()=>{
    console.log(`running on port ${PORT}`);
 }
);
})
.catch((error)=>{
    console.log("connection failed ",error);


});
