const STRINGS = {
    ru: {
        tagline: "интернет-обитатель. плюсер, электроник. снег +вайб.",
        warning: "Только для общения. Спам и рекламные рассылки строго запрещены.",
        tgHidden: "tg: (скрыто)",
        mailHidden: "mail: (скрыто)",
        show: "показать",
        dialogTitle: "// прежде чем написать",
        dialogOnly: "Автор оставляет эти контакты только для общения и обсуждений.",
        dialogSpam: "Спам, рассылки и реклама строго запрещены. Не добавляйте контакты в базы и списки рассылок.",
        dialogAgree: "Согласен и принимаю условие",
        close: "закрыть",
        accept: "принять",
        aboutTitle: "// обо мне",
        aboutText: "Привет! Мне 20, учусь в универе на программиста. Обитаю в интернете, тут в основном и общаюсь. Сам зимний, поэтому снег люблю отдельно.",
        stackTitle: "// стек",
        stackCpp: "любимый язык",
        hardware: "железо",
        stackHardware: "люблю разбираться в электронике",
        stackClaude: "моя правая рука",
        nowTitle: "// сейчас",
        nowCompany: "строю свою будущую компанию",
        nowProduct: "пилю свой первый коммерческий продукт",
        nowStudy: "заново учу физику и математику ради Mathin",
        nextTitle: "// дальше",
        nextPc: "свой портативный ПК на ESP32-P4, со своей ОС и всем остальным",
        nextRust: "Rust: мой ровесник, пора знакомиться",
        projectTitle: "// проект",
        projectStatus: "в работе",
        projectText: "Программа для школьников, в которой над учёбой работают вместе с ИИ.",
        castTitle: "// моё вещание",
        castChannel: "щп: Правый Носок",
        castBlog: "блог: записи",
        blogName: "блог",
        blogLoading: "загружаю...",
        blogEmpty: "пока пусто.",
        blogError: "не получилось загрузить записи.",
    },
    en: {
        tagline: "internet dweller. c++ dev, electronics guy. snow +vibe.",
        warning: "For conversation only. Spam and promo mailings are strictly forbidden.",
        tgHidden: "tg: (hidden)",
        mailHidden: "mail: (hidden)",
        show: "show",
        dialogTitle: "// before you write",
        dialogOnly: "The author shares these contacts only for conversation and discussion.",
        dialogSpam: "Spam, mailing lists and ads are strictly forbidden. Do not add these contacts to databases or mailing lists.",
        dialogAgree: "I agree and accept the condition",
        close: "close",
        accept: "accept",
        aboutTitle: "// about me",
        aboutText: "Hi! I'm 20, studying programming at university. I live on the internet, that's mostly where I talk to people. I'm a winter kid, so snow gets its own love.",
        stackTitle: "// stack",
        stackCpp: "favorite language",
        hardware: "hardware",
        stackHardware: "I love figuring out electronics",
        stackClaude: "my right hand",
        nowTitle: "// now",
        nowCompany: "building my future company",
        nowProduct: "working on my first commercial product",
        nowStudy: "relearning physics and math for Mathin",
        nextTitle: "// next",
        nextPc: "my own portable PC on ESP32-P4, with its own OS and everything else",
        nextRust: "Rust: same age as me, time we met",
        projectTitle: "// project",
        projectStatus: "active",
        projectText: "A program for school students, where you work on your studies together with AI.",
        castTitle: "// my broadcast",
        castChannel: "shitpost: Правый Носок",
        castBlog: "blog: posts",
        blogName: "blog",
        blogLoading: "loading...",
        blogEmpty: "nothing here yet.",
        blogError: "couldn't load the posts.",
    },
};

function readLang() {
    try {
        return localStorage.getItem("sudocxer-lang") === "en" ? "en" : "ru";
    } catch {
        return "ru";
    }
}

let currentLang = readLang();

function t(key) {
    return STRINGS[currentLang][key];
}

function applyLang() {
    document.documentElement.lang = currentLang;
    for (const element of document.querySelectorAll("[data-i18n]")) {
        element.textContent = t(element.dataset.i18n);
    }
    for (const button of document.querySelectorAll("[data-lang]")) {
        button.setAttribute("aria-pressed", button.dataset.lang === currentLang);
    }
    document.dispatchEvent(new Event("langchange"));
}

for (const button of document.querySelectorAll("[data-lang]")) {
    button.addEventListener("click", () => {
        currentLang = button.dataset.lang;
        try {
            localStorage.setItem("sudocxer-lang", currentLang);
        } catch {
            // выбор просто не запомнится
        }
        applyLang();
    });
}

applyLang();
