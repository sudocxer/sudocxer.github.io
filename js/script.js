const dialog = document.getElementById("contacts-dialog");
const agree = document.getElementById("contacts-agree");
const action = document.getElementById("contacts-action");
const openButton = document.getElementById("contacts-open");

openButton.addEventListener("click", () => dialog.showModal());

agree.addEventListener("change", () => {
    action.dataset.i18n = agree.checked ? "accept" : "close";
    action.textContent = t(action.dataset.i18n);
});

function reveal(id, text, href) {
    const link = document.getElementById(id);
    link.removeAttribute("data-i18n");
    link.textContent = text;
    link.href = href;
}

// контакты собираются только после согласия, в разметке их нет
action.addEventListener("click", () => {
    if (!agree.checked) {
        return;
    }
    const name = "sudocxer";
    const address = [name, "gxora.com"].join("@");
    reveal("tg-link", "tg: @" + name, "https://t.me/" + name);
    reveal("mail-link", "mail: " + address, "mailto:" + address);
    document.getElementById("contacts-warning").hidden = false;
    openButton.hidden = true;
});
