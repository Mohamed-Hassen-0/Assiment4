const express = require("express");
const fs = require("fs");

const app = express();
const port = 3000;

app.use(express.json());

// Q1
app.post("/user", (req, res) => {
  const { name, age, email } = req.body;

  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

  const isEmailExists = users.find((user) => {
    return user.email === email;
  });
  if (isEmailExists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const newUser = {
    id: Math.max(...users.map((user) => user.id)) + 1,
    name,
    age,
    email,
  };

  users.push(newUser);

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
  res.status(201).json({ message: "User created successfully", user: newUser });
});

// Q2
app.patch("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  const { name, age, email } = req.body;
  if (name) user.name = name;
  if (age) user.age = age;
  if (email) {
    const isEmailExists = users.find((user) => user.email === email);
    if (isEmailExists) {
      return res.status(400).json({ message: "Email already exists" });
    }
    user.email = email;
  }

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "User updated successfully", user });
});

//Q3
app.delete("/user{/:id}", (req, res) => {
  const id = Number(req.params.id || req.body.id);

  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(userIndex, 1);

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "User deleted successfully" });
});

// Q4
app.get("/user/getByName", (req, res) => {
  const {name} = req.query;

  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const user = users.find((user) => user.name === name);
  if (!user) {
    return res.status(400).json({ message: "User Not Found" });
  }
  res.status(200).json(user);
});

// Q5
app.get("/user", (req, res) => {

  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  
  res.status(200).json(users);
});
// Q6
app.get("/user/filter", (req, res) => {
  const {minAge} =req.query
  const minAgeNumber=Number(minAge)

  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const user = users.filter((user) => user.age >= minAgeNumber);
  if (user.length===0) {
    return res.status(400).json({ message: "No User Found" });
  }
  res.status(200).json(user);
});

// Q7
app.get("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const user = users.find((user) => user.id === id);
  if (!user) {
    return res.status(400).json({ message: "User Not Found" });
  }
  res.status(200).json(user);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
