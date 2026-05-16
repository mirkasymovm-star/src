const express = require("express");

const app = express();

app.use(express.json());


// ================= USERS =================

let users = [
    {
        id: 1,
        name: "Alex",
        age: 20,
        posts: []
    },
    {
        id: 2,
        name: "John",
        age: 22,
        posts: []
    }
];


// ================= POSTS =================

let posts = [
    {
        id: 1,
        title: "Iphone 15",
        price: 1200,
        author: "Alex"
    }
];


// ================= SYNC POSTS TO USERS =================

function syncPostsToUsers() {

    users.forEach(user => {
        user.posts = [];
    });

    posts.forEach(post => {

        const user = users.find(
            user => user.name === post.author
        );

        if (user) {
            user.posts.push(post);
        }

    });

}

syncPostsToUsers();


// ======================================================
// ===================== USERS API ======================
// ======================================================


// GET ALL USERS
app.get("/users", (req, res) => {
    res.json(users);
});


// GET USER BY ID
app.get("/users/:id", (req, res) => {

    const user = users.find(
        user => user.id == req.params.id
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});


// CREATE USER
app.post("/users", (req, res) => {

    const { name, age } = req.body;

    const newUser = {
        id: Date.now(),
        name,
        age,
        posts: []
    };

    users.push(newUser);

    res.status(201).json(newUser);
});


// UPDATE USER
app.put("/users/:id", (req, res) => {

    const user = users.find(
        user => user.id == req.params.id
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name || user.name;
    user.age = req.body.age || user.age;

    syncPostsToUsers();

    res.json(user);
});


// DELETE USER
app.delete("/users/:id", (req, res) => {

    users = users.filter(
        user => user.id != req.params.id
    );

    syncPostsToUsers();

    res.json({
        message: "User deleted"
    });
});



// ======================================================
// ===================== POSTS API ======================
// ======================================================


// GET ALL POSTS
app.get("/posts", (req, res) => {
    res.json(posts);
});


// GET POST BY ID
app.get("/posts/:id", (req, res) => {

    const post = posts.find(
        post => post.id == req.params.id
    );

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post);
});


// CREATE POST
app.post("/posts", (req, res) => {

    const { title, price, author } = req.body;

    const newPost = {
        id: Date.now(),
        title,
        price,
        author
    };

    posts.push(newPost);

    syncPostsToUsers();

    res.status(201).json(newPost);
});


// UPDATE POST
app.put("/posts/:id", (req, res) => {

    const post = posts.find(
        post => post.id == req.params.id
    );

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    post.title = req.body.title || post.title;
    post.price = req.body.price || post.price;
    post.author = req.body.author || post.author;

    syncPostsToUsers();

    res.json(post);
});


// DELETE POST
app.delete("/posts/:id", (req, res) => {

    posts = posts.filter(
        post => post.id != req.params.id
    );

    syncPostsToUsers();

    res.json({
        message: "Post deleted"
    });
});



// ================= SERVER =================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server started: http://localhost:${PORT}`);
});