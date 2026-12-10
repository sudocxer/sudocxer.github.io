const feed = document.getElementById("feed");
let posts = null;
let failed = false;

function localized(value) {
    return value?.[currentLang] || value?.ru || "";
}

function add(parent, tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) {
        element.className = className;
    }
    parent.append(element);
    return element;
}

function render() {
    if (posts === null) {
        return;
    }
    feed.textContent = "";
    if (posts.length === 0) {
        add(feed, "p", t(failed ? "blogError" : "blogEmpty"), "empty");
        return;
    }
    for (const post of posts) {
        const article = add(feed, "article", "", "post");
        add(article, "time", post.date);
        add(article, "h3", localized(post.title));
        add(article, "p", localized(post.text));
    }
}

document.addEventListener("langchange", render);

fetch("posts.json", { cache: "no-store" })
    .then((response) => {
        if (!response.ok) {
            throw new Error(`posts.json: ${response.status}`);
        }
        return response.json();
    })
    .then((data) => {
        posts = [...data.posts].sort((a, b) => b.date.localeCompare(a.date));
        render();
    })
    .catch((error) => {
        console.error(error);
        posts = [];
        failed = true;
        render();
    });
