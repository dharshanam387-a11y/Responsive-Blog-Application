// GET SAVED DATA

let users = JSON.parse(localStorage.getItem("users")) || [];
let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;


// SAVE DATA

function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("blogs", JSON.stringify(blogs));
}


// REGISTER FUNCTION

document.getElementById("register-form").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-password").value;

    if (users.some(user => user.email === email)) {
        alert("This email is already registered!");
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    saveData();

    alert("Registration successful! Please login.");

    this.reset();

    window.location.hash = "login";
});


// LOGIN FUNCTION

document.getElementById("login-form").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const user = users.find(user =>
        user.email === email && user.password === password
    );

    if (user) {

        currentUser = {
            name: user.name,
            email: user.email
        };

        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        alert("Login successful! Welcome " + user.name);

        this.reset();

        window.location.hash = "dashboard";

        displayBlogs();

    } else {
        alert("Invalid email or password!");
    }
});


// CREATE BLOG FUNCTION

document.getElementById("blog-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentUser) {
        alert("Please login before creating a blog!");
        window.location.hash = "login";
        return;
    }

    const title = document.getElementById("blog-title").value.trim();
    const author = document.getElementById("blog-author").value.trim();
    const image = document.getElementById("blog-image").value.trim();
    const content = document.getElementById("blog-content").value.trim();

    const newBlog = {
        id: Date.now(),
        title: title,
        author: author,
        image: image,
        content: content,
        email: currentUser.email
    };

    blogs.unshift(newBlog);

    saveData();

    alert("Your blog has been published!");

    this.reset();

    displayBlogs();

    window.location.hash = "home";
});


// DISPLAY BLOGS

function displayBlogs() {

    const blogList = document.getElementById("blog-list");
    const myBlogs = document.getElementById("my-blogs");

    blogList.innerHTML = "";
    myBlogs.innerHTML = "";

    blogs.forEach(blog => {

        const card = document.createElement("article");
        card.className = "blog-card";

        const image = document.createElement("img");
        image.src = blog.image || "https://placehold.co/600x400?text=My+Blog";
        image.alt = blog.title;
        image.onerror = function() {
            this.src = "https://placehold.co/600x400?text=My+Blog";
        };

        const info = document.createElement("div");
        info.className = "blog-info";

        const title = document.createElement("h3");
        title.textContent = blog.title;

        const content = document.createElement("p");
        content.textContent = blog.content;

        const author = document.createElement("p");
        author.className = "author";
        author.textContent = "By " + blog.author;

        info.append(title, content, author);
        card.append(image, info);

        blogList.appendChild(card);

        // SHOW USER'S OWN BLOGS

        if (currentUser && blog.email === currentUser.email) {

            const myCard = card.cloneNode(true);

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete Blog";

            deleteButton.addEventListener("click", function() {
                deleteBlog(blog.id);
            });

            myCard.querySelector(".blog-info").appendChild(deleteButton);

            myBlogs.appendChild(myCard);
        }

    });

    document.getElementById("total-blogs").textContent =
        currentUser ? blogs.filter(blog => blog.email === currentUser.email).length : 0;

    document.getElementById("user-welcome").textContent =
        currentUser ? "Welcome, " + currentUser.name + "!" : "Please login to view your dashboard.";

}


// DELETE BLOG FUNCTION

function deleteBlog(id) {

    const confirmDelete = confirm("Are you sure you want to delete this blog?");

    if (confirmDelete) {

        blogs = blogs.filter(blog => blog.id !== id);

        saveData();

        displayBlogs();

        alert("Blog deleted successfully!");
    }
}


// INITIAL PAGE LOAD

displayBlogs();