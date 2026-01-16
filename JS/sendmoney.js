

document.addEventListener('DOMContentLoaded', () => {
    cargarContactosEnSelect();
});


function guardarContacto() {
    const nombre = document.getElementById('nuevoNombre').value.trim();
    const cta = document.getElementById('nuevaCTA').value.trim();
    const alias = document.getElementById('nuevoAlias').value.trim();
    const banco = document.getElementById('nuevoBanco').value.trim();

    if (!nombre || !cta || !banco) {
        alert("Por favor, completa el Nombre, numero de cta y Banco para continuar");
        return;
    }

    const nuevoContacto = {
        nombre: nombre,
        cta: cta,
        alias: alias || "Sin Alias",
        banco: banco 
    };

    let contactos = JSON.parse(localStorage.getItem('contactos')) || [];
    contactos.push(nuevoContacto);
    localStorage.setItem('contactos', JSON.stringify(contactos));

   
    document.getElementById('nuevoNombre').value = '';
    document.getElementById('nuevaCTA').value = '';
    document.getElementById('nuevoAlias').value = '';
    document.getElementById('nuevoBanco').value = '';

   
    const modalElement = document.getElementById('modalContacto');
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();

  
    cargarContactosEnSelect();
    alert("Contacto guardado exitosamente.");
}

function cargarContactosEnSelect() {
    const select = document.getElementById('selectContacto');
    const contactos = JSON.parse(localStorage.getItem('contactos')) || [];

    select.innerHTML = '<option value="" selected disabled>Elige un contacto...</option>';

    contactos.forEach(contacto => {
        const option = document.createElement('option');
        option.value = contacto.nombre;
        option.textContent = `${contacto.nombre} - ${contacto.banco}`;
        select.appendChild(option);
    });
}


function confirmarEnvio() {
    const select = document.getElementById('selectContacto');
    const inputMonto = document.getElementById('MontoEnvio');
    const successDiv = document.getElementById("loginOK");
    const errorDiv = document.getElementById("loginError");
    
    const destinatario = select.value;
    const monto = parseInt(inputMonto.value);

    if (!destinatario) {
       
        errorDiv.textContent = `Debes seleccionar un destinatario de la lista.`;
        errorDiv.classList.remove("d-none");
        successDiv.classList.add("d-none");

        return;
    }


    if (isNaN(monto) || monto <= 0 || monto < 1000) {
    
         errorDiv.textContent = `Ingresa un monto minimo de $1.000 para enviar.`;
        errorDiv.classList.remove("d-none");
        successDiv.classList.add("d-none");
        return;
    }

    let saldo = parseInt(localStorage.getItem('VSaldoDisponible'));
    if (isNaN(saldo)) saldo = "0"; 
    if (saldo >= monto) {
      
        saldo -= monto;
        localStorage.setItem('VSaldoDisponible', saldo);

      
        let movimientos = JSON.parse(localStorage.getItem('movimientos')) || [];
        movimientos.unshift({
            tipo: `Transferencia a ${destinatario}`,
            monto: -monto,
            fecha: new Date().toLocaleString('es-cl')
        });
        localStorage.setItem('movimientos', JSON.stringify(movimientos));

    
        successDiv.textContent = `Transferencia exitosa a ${destinatario} por $${monto.toLocaleString('es-cl')}`;
        successDiv.classList.remove("d-none");
        errorDiv.classList.add("d-none");
        
        
        document.querySelector("button[onclick='confirmarEnvio()']").disabled = true;

        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 1200);

    } else {
    
        errorDiv.textContent = `Saldo insuficiente para realizar esta transferencia.`;
        errorDiv.classList.remove("d-none");
        successDiv.classList.add("d-none");
    }
}