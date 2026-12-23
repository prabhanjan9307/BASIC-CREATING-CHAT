const mongoose=require("mongoose");
const Chat=require("./models/chat.js");

main()
    .then((res)=>{
        console.log("CD");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
        from: "NEHA",
        to: "RAHUL",
        msg: "Hey, how are you?",
        created_at: new Date()
    },
    {
        from: "PRIYA",
        to: "AMAN",
        msg: "Are you coming to college?",
        created_at: new Date()
    },
    {
        from: "ROHIT",
        to: "KARAN",
        msg: "Let's play cricket today.",
        created_at: new Date()
    },
    {
        from: "ANJALI",
        to: "SIMRAN",
        msg: "Did you complete the assignment?",
        created_at: new Date()
    },
    {
        from: "ARJUN",
        to: "VIKAS",
        msg: "Send me the notes.",
        created_at: new Date()
    }
];

Chat.insertMany(allChats);