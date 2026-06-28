const express = require('express')
const User = require('./model/User')
const router = express.Router()

let users = [
    {id:1,name:"test user1"},
    {id:2,name:"test user2"}
]

router.get("/status",(req,res) =>{
    res.json({message:"app is running"})
})

router.get("/all",(req,resp) => {
    const user = User.find();
    resp.json(user)
})

router.get("/user/:id",(req,resp) =>{
    const user = User.find((user) => user.id === parseInt(req.params.id))
    user ? resp.json(user): resp.status(404).json({message:"User not found"})
})

router.post("/add/user",(req,resp)=>{
    const user = new User(req.body)
    user.save()
    resp.json(user)
})

router.put("/update/:id",async (req,resp)=>{

    const updatedUser = await User.findOneAndUpdate(
            { id: parseInt(req.params.id) },
            req.body,
            { new: true } // return updated doc
        )

        if(!updatedUser){
            return resp.status(400).json({"message":"user not found"})
        }
        resp.json(updatedUser)
    
});

module.exports = router
