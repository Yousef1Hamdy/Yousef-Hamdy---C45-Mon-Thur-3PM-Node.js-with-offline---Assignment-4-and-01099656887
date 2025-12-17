const { randomUUID } = require("node:crypto");
const path = require("node:path");
const fs = require("node:fs/promises");
const express = require("express");
const app = express();
const port = 3000;

const filePath = path.resolve("./index.json");

//============================File System====================
//   =============read file===============
async function readUserFile(path) {
  try {
    const data = await fs.readFile(path, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.log("Error handling file ", error);
  }
}
//====================== write file=================
async function writeUserFile(path, data) {
  try {
    await fs.writeFile(path, JSON.stringify(data), "utf-8");
  } catch (error) {
    console.log("Error handling file ", error);
  }
}

// ===========================Routing===========================
// 1-Create an API that adds a new user to your users stored in a JSON file.

app.use(express.json());

app.post("/addUser", async (req, res, next) => {
  try {
    // get data from body
    const new_user = { ...req.body, id: randomUUID() };
    // read file user
    const users = (await readUserFile(filePath)) || [];
    // if user exist
    const userExist = users.find((user) => user.email === new_user.email);
    // true
    if (userExist)
      return res.status(409).json({ message: "user already exist" });

    // add user
    users.push(new_user);
    await writeUserFile(filePath, users);
    return res.status(201).json({ message: "user added", new_user });
  } catch (error) {
    res.status(500).json({ message: "Error saving user" });
  }
});

// 2-Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.

app.patch("/user/:userId", async (req, res, next) => {
  try {
    // get id from params
    const user_id = req.params.userId;
    console.log(user_id);
    // read file user
    const users = (await readUserFile(filePath)) || [];

    // if user exist
    const userIndex = users.findIndex((user) => String(user.id) === user_id);
    // false
    if (userIndex === -1)
      return res.status(404).json({ message: "user not found" });
    users[userIndex] = {
      ...users[userIndex],
      ...req.body,
    };

    // update users
    await writeUserFile(filePath, users);
    return res.status(201).json({ message: "user updated", users });
  } catch (error) {
    res.status(500).json({ message: "Error updating user" });
  }
});

// 3- Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.

app.delete("/user/:userId", async (req, res, next) => {
  try {
    // get id from params
    const user_id = req.params.userId;
    // read file user
    const users = (await readUserFile(filePath)) || [];

    // if user exist
    const userIndex = users.findIndex((user) => String(user.id) === user_id);
    // false
    if (userIndex === -1)
      return res.status(404).json({ message: "user not found" });

    const filterUsers = users.filter((user) => String(user.id) !== user_id);

    // update users
    await writeUserFile(filePath, filterUsers);
    return res.status(200).json({ message: "user deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
});

// 4- Create an API that gets a user by their name. The name will be provided as a query parameter.

app.get("/user/getByName", async (req, res, next) => {
  try {
    const { name } = req.query;
    // read file user
    const users = (await readUserFile(filePath)) || [];

    // if user exist
    const user = users.find((user) => user.name === name);
    // false
    if (!user) return res.status(404).json({ message: "user not found" });

    return res.status(200).json({ message: "user found", user });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
});

// 5-Create an API that gets all users from the JSON file.
app.get("/user", async (req, res, next) => {
  try {
    const users = (await readUserFile(filePath)) || [];
    return res.status(200).json({ message: "users : ", users });
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// 6-Create an API that filters users by minimum age
app.get("/user/filter", async (req, res, next) => {
  try {
    const { minAge } = req.query;
    // read file user
    const users = (await readUserFile(filePath)) || [];

    // if user exist
    const filteredUsers = users.filter((user) => user.age <= minAge);
    // false
    if (!filteredUsers)
      return res.status(404).json({ message: "user not found" });

    return res.status(200).json({
      message: "users found",
      count: filteredUsers.length,
      filteredUsers,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// 7- Create an API that gets User by ID
app.get("/user/:userId", async (req, res, next) => {
  try {
    // get id from params
    const user_id = req.params.userId;
    // read file user
    const users = (await readUserFile(filePath)) || [];

    // if user exist
    const user = users.find((user) => String(user.id) === user_id);
    // false
    if (!user) return res.status(404).json({ message: "user not found" });

    return res.status(200).json({ message: "user found", user });
  } catch (error) {
    res.status(500).json({ message: "Error can't found user" });
  }
});

app.all("{/*dummy}", (req, res, next) => {
  return res.status(404).json({ message: "invalid routing" });
});

app.listen(port, () => {
  console.log(`Server is running on port :: ${port} 🚀`);
});
