const express = require("express");
const jwt = require("jsonwebtoken");
const SECRET_KEY = "your_jwt_secret_key";
const cors = require("cors")
const app = express();
app.use(express.json());
app.use(cors());

const users = [];

function auth(req,res,next){
    const token = req.headers.authorization;
    if(token){
        jwt.verify(token,SECRET_KEY,(err,decoded)=>{
            if(err){
                res.status(401).send({message:"unauthorized"});
            }
            else{
                req.user = decoded;
                next();
            }
        })
    }
    else{
        res.status(401).send({message:"Not enough data"});
    }
}

app.post("/signup", (req, res) => {
    const { username, password } = req.body;

    if (users.find(user => user.username === username)) {
        res.send({ message: "409" });
    }
    else {
        users.push({
            username,
            password
        });
    }

    res.send({ message: "Signup successful" });

});
app.post("/signin",(req,res)=>{
    const {username,password}=req.body;
    const user = users.find(user => user.username === username && user.password === password);
    if(user){
        const token = jwt.sign({username},SECRET_KEY);
        res.send({message:"Signin successful",token,status:200});
    }
    else{
        res.send({message:"Invalid credentials",status:401});
    }
})
app.get("/me",auth,(req,res)=>{
    const {username} = req.user;
    const user = users.find(user => user.username === username);
    if(user){
        res.send({username:user.username});
    }
    else{
        res.status(404).send({message:"User not found"});
    }
})
app.listen(3000, () => {
    console.log("Server started on port 3000");
});