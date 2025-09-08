import express from "express";
import bodyParser from "body-parser";
import { fileURLToPath } from "url";
import { dirname, parse } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

let posts = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname + "/public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { post: posts });
});

app.get("/new", (req, res) => {
  res.render("new");
});

app.post("/delete/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  posts = posts.filter((p) => p.id !== postId);

  console.log("Post deleted with id: ", postId);
  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const postId = parseInt(req.params.id);

  if (posts.find((p) => p.id === postId)) {
    res.render("edit", { post: posts });
  } else {
    res.redirect("/");
  }
});

app.post("/edit/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const { title, author, content } = req.body;
  const postIndex = posts.findIndex((p) => p.id === postId);
  if (postIndex != -1 && title && content && author) {
    posts[postIndex] = {
      ...posts[postIndex],
      title: title.trim(),
      author: author.trim(),
      content: content.trim(),
      editedDate: new Date().toLocaleDateString("en-In", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };
    console.log("Post Updated", posts[postIndex].title);
  }
  res.redirect("/");
});

app.post("/posts", (req, res) => {
  const { title, author, content } = req.body;
  if (title && author && content) {
    const newPost = {
      id: posts.length + 1,
      title: title.trim(),
      author: author.trim(),
      content: content.trim(),

      date: new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    posts.unshift(newPost);
    console.log("New Post created", posts.title);
  }
  res.redirect("/");
});
app.listen(port, () => {
  console.log("Listening at port 3000");
});
