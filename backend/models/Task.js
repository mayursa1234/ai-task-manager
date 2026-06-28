import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
{
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    title:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    category:{
        type:String
    },

    priority:{
        type:String,
        enum:["Low","Medium","High"],
        default:"Medium"
    },

    status:{
        type:String,
        enum:[
            "Pending",
            "In Progress",
            "Completed"
        ],
        default:"Pending"
    },

    dueDate:{
    type:Date,
    required:true
},

    aiSuggestion:{
        type:String
    }

},
{
    timestamps:true
}
);

export default mongoose.model("Task", taskSchema);