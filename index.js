import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));


let blogs = [
    {
        id: 1,
        title: "My Journey into Web Development",
        author: "Rohith",
        date: "August 25, 2026",
        content: `Web development has become one of the most exciting areas of technology for me.

When I first started learning, I was confused by the number of technologies and concepts available. I started with HTML and CSS to understand how websites are structured and designed.

Then I moved into JavaScript, which helped me understand how websites become interactive and dynamic.

As I progressed, I started learning backend technologies such as Node.js and Express.js. This helped me understand what happens behind the scenes when a user interacts with a website.

The biggest lesson I have learned is that programming is best learned by building. Every project brings new challenges, errors, and opportunities to improve.

I am still learning, but every project I build gives me more confidence and motivates me to explore the world of full-stack development.`
    },

    {
        id: 2,
        title: "Why Every Developer Should Learn Git and GitHub",
        author: "Rohith",
        date: "August 25, 2026",
        content: `Git and GitHub are two of the most important tools for modern developers.

Git allows developers to track changes in their code. Instead of worrying about losing previous versions of a project, developers can create commits and return to earlier versions whenever necessary.

GitHub allows developers to store repositories online, collaborate with others, and showcase their projects.

Commands such as git init, git add, git commit, git push, git pull, and git clone form the foundation of a basic Git workflow.

At first, Git commands can seem confusing. But with regular practice, they become a natural part of development.

Learning Git and GitHub is not only useful for personal projects. These tools are essential when collaborating with development teams and contributing to real-world software projects.`
    },

    {
        id: 3,
        title: "Understanding Node.js: JavaScript Beyond the Browser",
        author: "Rohith",
        date: "August 25, 2026",
        content: `JavaScript was originally created to make web pages interactive inside browsers. Node.js changed this by allowing JavaScript to run outside the browser.

Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. It allows developers to use JavaScript for backend development, APIs, command-line applications, and many other applications.

One thing I like about Node.js is that developers can use JavaScript for both frontend and backend development.

While learning Node.js, I started understanding concepts such as modules, npm, HTTP requests, servers, and asynchronous programming.

Node.js opened the door to backend development for me and made JavaScript much more powerful and interesting.`
    },

    {
        id: 4,
        title: "Getting Started with Express.js",
        author: "Rohith",
        date: "August 25, 2026",
        content: `Express.js makes building web applications with Node.js much easier.

Instead of creating everything from scratch, Express provides a simple way to create servers, define routes, handle requests, and send responses.

One of the first concepts I learned was routing. Different URLs can perform different actions depending on the request received by the server.

For example, a GET request can display a webpage, while a POST request can send information from a form to the server.

Express also supports middleware, which allows developers to execute functions during the request-response cycle.

Learning Express.js helped me understand how backend applications are structured and how frontend pages communicate with servers.`
    },

    {
        id: 5,
        title: "What I Learned from Building a Blog Application",
        author: "Rohith",
        date: "August 25, 2026",
        content: `Building a blog application helped me connect multiple web development concepts together.

The application uses Node.js and Express.js for the backend and EJS for generating dynamic HTML pages.

The main functionality includes creating, viewing, editing, and deleting blog posts. These operations helped me understand the basics of CRUD functionality.

I also learned how forms send information to the server and how Express routes process that information.

During development, I faced several errors while working with routes, EJS templates, and CSS. Debugging those problems helped me understand the application much better.

This project showed me that even relatively small projects can provide valuable practical experience.`
    },

    {
        id: 6,
        title: "The Importance of Building Projects",
        author: "Rohith",
        date: "August 25, 2026",
        content: `Watching tutorials can help you understand programming concepts, but building projects is where real learning begins.

When you build something yourself, you have to decide how different parts of the application should work together.

You encounter errors that were never shown in a tutorial. You search documentation, experiment with solutions, debug problems, and sometimes rewrite your code.

That process is extremely valuable.

Projects transform theoretical knowledge into practical skills. Instead of simply knowing what a route or function is, you begin understanding when and why to use it.

My goal is to continue building projects that solve real problems and gradually move from simple applications to more advanced systems.`
    },

    {
        id: 7,
        title: "Consistency Beats Motivation",
        author: "Rohith",
        date: "August 25, 2026",
        content: `Motivation can help you start learning something new, but consistency is what helps you continue.

There will be days when programming feels exciting and days when even a small bug feels frustrating.

The important thing is to keep moving forward.

Learning for one or two hours consistently can be more effective than studying for ten hours once and then taking a long break.

Every coding problem solved, every bug fixed, and every project completed adds to your experience.

Progress may not always be visible immediately, but small improvements accumulate over time.

Instead of focusing on becoming a great developer quickly, I believe the better goal is to become a little better every day.`
    },

    {
        id: 8,
        title: "My Goal: Becoming a Full-Stack Developer",
        author: "Rohith",
        date: "August 25, 2026",
        content: `My current goal is to become a strong full-stack developer.

I am focusing on understanding the fundamentals rather than simply learning as many technologies as possible.

On the frontend, I am working with HTML, CSS, and JavaScript. On the backend, I am learning Node.js, Express.js, and EJS.

Alongside web development, I am also working on Data Structures and Algorithms because problem-solving is an important part of becoming a better programmer.

I also want to become comfortable with Git and GitHub so that I can manage my projects professionally and collaborate effectively.

There is still a lot to learn, but every project and every coding session is helping me move closer to my goal.

The journey has just started, and I am excited to see where it leads.`
    }
];


// HOME PAGE
app.get("/", (req, res) => {
    res.render("index.ejs", {
        blogs: blogs
    });
});


// CREATE PAGE
app.get("/create", (req, res) => {
    res.render("create.ejs");
});


// CREATE BLOG
app.post("/create", (req, res) => {

    const newBlog = {
        id:
            blogs.length > 0
                ? Math.max(...blogs.map(blog => blog.id)) + 1
                : 1,

        title: req.body.title,
        author: req.body.author,
        date: new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        }),
        content: req.body.content
    };

    blogs.push(newBlog);

    res.redirect("/");
});


// READ INDIVIDUAL BLOG
app.get("/post/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const blog = blogs.find(blog => blog.id === id);

    if (!blog) {
        return res.status(404).send("Blog post not found");
    }

    res.render("post.ejs", {
        blog: blog
    });
});


// EDIT PAGE
app.get("/edit/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const blog = blogs.find(blog => blog.id === id);

    if (!blog) {
        return res.status(404).send("Blog post not found");
    }

    res.render("edit.ejs", {
        blog: blog
    });
});


// UPDATE BLOG
app.post("/edit/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const blog = blogs.find(blog => blog.id === id);

    if (!blog) {
        return res.status(404).send("Blog post not found");
    }

    blog.title = req.body.title;
    blog.author = req.body.author;
    blog.content = req.body.content;

    res.redirect("/");
});


// DELETE BLOG
app.post("/delete/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = blogs.findIndex(blog => blog.id === id);

    if (index !== -1) {
        blogs.splice(index, 1);
    }

    res.redirect("/");
});


app.listen(port, () => {
    console.log(`Server running on Port:${port}`);
});
