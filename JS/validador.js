document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("FormLogin");

    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const correo = document.getElementById("VCorreo").value;
            const pass = document.getElementById("VPass").value;
            const errorDiv = document.getElementById("loginError");
            const successDiv = document.getElementById("loginOK");

            if (errorDiv) errorDiv.classList.add("d-none");

            validarAcceso(correo, pass, errorDiv, successDiv);
        });
    }
});

function validarAcceso(PCorreo, PPass, errorContainer, successContainer) {
    const USER_OK = "admin@wallet.cl";
    const PASS_OK = "1234";

    if (PCorreo === USER_OK && PPass === PASS_OK) {
        if (successContainer) {
            successContainer.textContent = "¡Ingreso exitoso! Redirigiendo...";
            successContainer.classList.remove("d-none");
        }
        setTimeout(() => { window.location.href = "menu.html"; }, 800);
    } else {
        if (errorContainer) {
            errorContainer.textContent = "Correo o contraseña incorrectos.";
            errorContainer.classList.remove("d-none");
        }
        if (document.getElementById("VPass")) document.getElementById("VPass").value = "";
    }
}