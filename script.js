// Kayıt işlemi
function register() {
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    if (email === "" || password === "") {
        alert("Lütfen tüm alanları doldurun.");
        return;
    }

    // Kayıt verilerini localStorage'a yaz
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Başarıyla kayıt oldunuz!");

    // login sayfası -> index.html oldu
    window.location.href = "index.html?registered=true";
}


// Giriş işlemi
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");

    if (email === savedEmail && password === savedPassword) {
        alert("Giriş başarılı!");
        window.location.href = "home.html";
    } else {
        alert("E-posta veya şifre hatalı!");
    }
}


// Giriş kontrolü (home için)
function checkLogin() {
    const savedEmail = localStorage.getItem("userEmail");
    if (!savedEmail) {
        window.location.href = "index.html";
    }
}


// Çıkış işlemi
function logout() {
    alert("Başarıyla çıkış yaptınız!");
    window.location.href = "index.html";
}
