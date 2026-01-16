document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('FormularioDeposito');
    const errorDiv = document.getElementById("loginError");
    const successDiv = document.getElementById("loginOK");


    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputMonto = document.getElementById('VMontoDeposito');
            const montoADepositar = parseInt(inputMonto.value);

            if (isNaN(montoADepositar) || montoADepositar < 1000) {
                alert("Por favor, ingresa un monto válido (mínimo $1.000)");
                return;
            }

            let saldoActual = parseInt(localStorage.getItem('VSaldoDisponible')) || "0";


            const nuevoSaldo = saldoActual + montoADepositar;


            localStorage.setItem('VSaldoDisponible', nuevoSaldo.toString());


            let historial = JSON.parse(localStorage.getItem('movimientos')) || [];
            historial.unshift({
                tipo: 'Depósito Realizado',
                monto: montoADepositar,
                fecha: new Date().toLocaleString()
            });
            localStorage.setItem('movimientos', JSON.stringify(historial));


            successDiv.textContent = "Depósito exitoso: $" + montoADepositar.toLocaleString('es-CL');
            successDiv.classList.remove("d-none");
            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 800);
            
        });
    }
});