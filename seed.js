const {connectDB, mongoose} = require('./db');
const {User} = require('./models/user');
const {Task} = require('./models/task');

async function main(){
    await connectDB();

    await User.deleteMany({});
    await Task.deleteMany({});

    await User.insertMany([
        {name:"favour mwangi", email:"favourmwangi@gmail.com", role:"student"},
        {name:"washington ochieng", email:"washington ochieng", role:"student"}
    ]);

    await Task.insertMany([
        {title:"write proposal", statu:"todo", owner:"favour"},
        {title:"design schema", status:"in_progress", owner:"washington"}
    ]);
    console.log("data populated")
    await mongoose.disconnect();
}

main();
