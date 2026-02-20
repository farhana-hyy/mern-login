require("dotenv").config();
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Atlas Connected"))
  .catch(err => console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User =
  mongoose.models.User || mongoose.model("User", userSchema);

User.insertMany([
  { name: "Farhana", email: "farhana@gmail.com" },
  { name: "Rahul", email: "rahul@gmail.com" },
  { name: "Aisha", email: "aisha@gmail.com" },
]).then(() => {
  console.log("✅ Data Inserted");
  mongoose.disconnect();
});