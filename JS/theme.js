document.addEventListener('DOMContentLoaded', () => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) document.body.classList.add('dark-mode');
    
    insertarBotonModoOscuro();
});

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDark);
}

function insertarBotonModoOscuro() {
    if (document.getElementById('themeBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'themeBtn';
    btn.innerHTML = '🌓';
    btn.onclick = toggleDarkMode;
    Object.assign(btn.style, {
        position: 'fixed', bottom: '20px', right: '20px',
        borderRadius: '50%', width: '50px', height: '50px',
        zIndex: '1000', fontSize: '20px'
    });
    document.body.appendChild(btn);
}