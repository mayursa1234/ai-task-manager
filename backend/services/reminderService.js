import cron from "node-cron";

import Task from "../models/Task.js";
import User from "../models/User.js";

import sendEmail
from "../utils/sendEmail.js";

const startReminderService = () => {

cron.schedule(
"0 9 * * *",

async () => {

try {

const tomorrow = new Date();

tomorrow.setDate(
tomorrow.getDate() + 1
);

const tasks =
await Task.find({
status:"Pending"
});

for(const task of tasks){

const taskDate =
new Date(task.dueDate);

if(
taskDate.toDateString()
===
tomorrow.toDateString()
){

const user =
await User.findById(
task.userId
);

await sendEmail(

user.email,

"Task Reminder",

`Reminder:
Task "${task.title}"
is due tomorrow.`

);

}

}

console.log(
"Reminder Check Completed"
);

} catch(error){

console.log(error);

}

});

};

export default startReminderService;