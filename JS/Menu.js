document.addEventListener('DOMContentLoaded', () => {
    
    let saldoGuardado = localStorage.getItem('VSaldoDisponible');

        const saldoNumerico = parseInt(saldoGuardado) || 0;

    const formateador = new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0
    });

    const display = document.getElementById('VSaldoDisponible');
    if (display) {
        display.textContent = formateador.format(saldoNumerico);
    }
});