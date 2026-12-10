const dialog = document.getElementById("contacts-dialog");
const agree = document.getElementById("contacts-agree");
const action = document.getElementById("contacts-action");
const openButtons = document.querySelectorAll(".contact-open");

for (const button of openButtons) {
    button.addEventListener("click", () => dialog.showModal());
}

agree.addEventListener("change", () => {
    action.textContent = agree.checked ? "принять" : "закрыть";
});

function reveal(id, text, href) {
    const link = document.getElementById(id);
    link.textContent = text;
    link.href = href;
    link.hidden = false;
}

// контакты собираются только после согласия, в разметке их нет
action.addEventListener("click", () => {
    if (!agree.checked) {
        return;
    }
    const name = "sudocxer";
    const address = [name, "gxora.com"].join("@");
    reveal("tg-link", "tg: @" + name, "https://t.me/" + name);
    reveal("mail-link", address, "mailto:" + address);
    document.getElementById("contacts-warning").hidden = false;
    for (const button of openButtons) {
        button.hidden = true;
    }
});
