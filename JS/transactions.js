document.addEventListener('DOMContentLoaded', () => {
    const formateador = new Intl.NumberFormat('es-cl', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0 
    });

    const movimientos = JSON.parse(localStorage.getItem('movimientos')) || [
        {tipo: 'Saldo Inicial', monto: 0, fecha: '01/01/2026'}
    ];
    
    const lista = document.getElementById('listaMovimientos');
    if (lista) {
        lista.innerHTML = '';
        movimientos.forEach(m => {
            const item = document.createElement('div');
            item.className = "list-group-item d-flex justify-content-between align-items-center shadow-sm mb-2 rounded border-0";

            const montoFormateado = formateador.format(m.monto);

            item.innerHTML = `
                <div>
                    <strong class="fs-5">${m.tipo}</strong><br>
                    <small>${m.fecha}</small>
                </div>
                <span class="${m.monto > 0 ? 'text-success' : 'text-danger'} fw-bold fs-5">
                    ${montoFormateado}
                </span>`;
            
            lista.appendChild(item);
        });
    }
});