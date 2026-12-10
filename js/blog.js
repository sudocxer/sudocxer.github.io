// Движок блога: каждый .md или .txt из папки blogs репозитория становится записью.
// Заголовок: первая строка "# ...", иначе имя файла.
// Дата: из имени вида 2026-12-10-название.md, иначе день первой загрузки файла.
// Английская версия (по желанию): тот же файл с .en перед расширением.
const API = "https://api.github.com/repos/sudocxer/sudocxer.github.io";
const FOLDER = "blogs";
const POST = /\.(md|txt)$/i;
const ENGLISH = /\.en\.(md|txt)$/i;

const feed = document.getElementById("feed");
let posts = null;
let failed = false;

async function request(url) {
    const response = await fetch(url);
    if (!response.ok) {
        const error = new Error(`${url}: ${response.status}`);
        error.status = response.status;
        throw error;
    }
    return response;
}

function stem(name) {
    return name.replace(ENGLISH, "").replace(POST, "");
}

async function uploadDate(file) {
    const named = file.name.match(/^\d{4}-\d{2}-\d{2}/);
    if (named) {
        return named[0];
    }
    const key = `sudocxer-blog-date:${file.path}`;
    try {
        const saved = localStorage.getItem(key);
        if (saved) {
            return saved;
        }
    } catch {
        // без хранилища дата просто запросится заново
    }
    try {
        const url = `${API}/commits?path=${encodeURIComponent(file.path)}&per_page=100`;
        const commits = await (await request(url)).json();
        const date = commits.at(-1).commit.author.date;
        try {
            localStorage.setItem(key, date);
        } catch {
            // см. выше
        }
        return date;
    } catch (error) {
        console.error(error);
        return "";
    }
}

async function readVersion(file) {
    // sha в адресе, чтобы после правки не показывалась старая копия
    const response = await request(`${file.download_url}?v=${file.sha}`);
    let body = (await response.text()).replace(/^﻿/, "").replace(/\r\n/g, "\n").trim();
    let title = stem(file.name).replace(/^\d{4}-\d{2}-\d{2}[-_ ]*/, "");
    const heading = body.match(/^#[ \t]+(.+)/);
    if (heading) {
        title = heading[1].trim();
        body = body.slice(heading[0].length).trim();
    }
    return { title, body, url: file.download_url, markdown: /\.md$/i.test(file.name) };
}

async function loadPosts() {
    let files = [];
    try {
        files = await (await request(`${API}/contents/${FOLDER}`)).json();
    } catch (error) {
        if (error.status !== 404) {
            throw error;
        }
    }
    files = files.filter((file) => file.type === "file" && POST.test(file.name)
        && !/^[._]/.test(file.name) && file.name.toLowerCase() !== "readme.md");

    const english = new Map(files.filter((file) => ENGLISH.test(file.name)).map((file) => [stem(file.name), file]));
    const loaded = await Promise.all(files.filter((file) => !ENGLISH.test(file.name)).map(async (file) => {
        const translation = english.get(stem(file.name));
        const [date, ru, en] = await Promise.all([
            uploadDate(file),
            readVersion(file),
            translation ? readVersion(translation) : null,
        ]);
        return { date, ru, en };
    }));
    return loaded.sort((a, b) => b.date.localeCompare(a.date));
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

function addBody(parent, version) {
    const body = add(parent, "div", "", "body");
    if (!version.markdown) {
        add(body, "p", version.body, "plain");
        return;
    }
    // template не грузит картинки, пока относительные адреса не исправлены
    const template = document.createElement("template");
    template.innerHTML = marked.parse(version.body, { breaks: true });
    for (const element of template.content.querySelectorAll("img[src], a[href]")) {
        const attribute = element.tagName === "IMG" ? "src" : "href";
        const value = element.getAttribute(attribute);
        if (!value.startsWith("#")) {
            element.setAttribute(attribute, new URL(value, version.url).href);
        }
    }
    body.append(template.content);
}

function render() {
    feed.textContent = "";
    if (posts === null) {
        add(feed, "p", t("blogLoading"), "empty");
        return;
    }
    if (posts.length === 0) {
        add(feed, "p", t(failed ? "blogError" : "blogEmpty"), "empty");
        return;
    }
    for (const post of posts) {
        const version = (currentLang === "en" && post.en) || post.ru;
        const article = add(feed, "article", "", "post");
        const date = post.date.length > 10 ? new Date(post.date).toLocaleDateString("sv-SE") : post.date;
        add(article, "time", date);
        if (version.title) {
            add(article, "h3", version.title);
        }
        addBody(article, version);
    }
}

document.addEventListener("langchange", render);
render();

loadPosts()
    .then((loaded) => {
        posts = loaded;
    })
    .catch((error) => {
        console.error(error);
        posts = [];
        failed = true;
    })
    .finally(render);
