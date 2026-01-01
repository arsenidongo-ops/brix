let selectedProduct = "";

function show(id) {
    document.querySelectorAll("section").forEach(s => s.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

function goInscription() {
    show("inscription");
}

function sendCode() {
    let nom = document.getElementById("nom").value;
    let mail = document.getElementById("mail").value;

    if (nom === "" || mail === "") {
        document.getElementById("err1").textContent = "Nom et mail obligatoires";
        return;
    }

    show("loading");
    setTimeout(() => show("verification"), 15000);
}

function checkCode() {
    let code = document.getElementById("code").value;
    if (code !== "5002") {
        document.getElementById("err2").textContent = "Code incorrect";
        return;
    }

    show("loading");
    setTimeout(() => show("questions"), 15000);
}

function goShop() {
    show("loading");
    setTimeout(() => show("shop"), 15000);
}

function showMsg(product) {
    selectedProduct = product;
    show("whatsappMsg");
}

function goWhatsapp() {
    let phone = "241077202343";
    let msg = encodeURIComponent(
        "Bonjour, je suis intéressé par : " + selectedProduct
    );
    window.location.href = `https://wa.me/${phone}?text=${msg}`;
}
