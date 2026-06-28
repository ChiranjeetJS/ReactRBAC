const mongoose = require('mongoose')
const Todo = new mongoose.Schema({
    topic: {
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    todoId:{
      type:I,
      
    }
})
module.exports = mongoose.model("User", userSchema);