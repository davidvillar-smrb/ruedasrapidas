document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formTaller');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const contenedor = document.getElementById('contenedor-formulario');
            
            // Animación de salida del formulario
            contenedor.style.opacity = '0';
            
            setTimeout(() => {
                contenedor.innerHTML = `
                    <div style="text-align: center; padding: 50px 20px; animation: slideUp 0.6s forwards;">
                        <div style="width: 80px; height: 80px; background: #22c55e; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                            <i class="fas fa-check" style="font-size: 2.5rem; color: white;"></i>
                        </div>
                        <h2 style="font-size: 2rem; margin-bottom: 15px;">¡Solicitud Enviada!</h2>
                        <p style="color: #a0a0a8; line-height: 1.6; margin-bottom: 30px;">
                            Hemos recibido los detalles de tu vehículo correctamente.<br>
                            Un asesor de <strong>Ruedas Rápidas</strong> te contactará en breve.
                        </p>
                        <button onclick="location.reload()" style="background: transparent; border: 1px solid #333; color: white; padding: 10px 25px; border-radius: 5px; cursor: pointer; transition: 0.3s;">
                            Nueva consulta
                        </button>
                    </div>
                `;
                contenedor.style.opacity = '1';
            }, 300);

            window.scrollTo({ top: contenedor.offsetTop - 150, behavior: 'smooth' });
        });
    }
});

// Estilo extra para la animación de JS
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideUp {
        from { transform: translateY(30px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(style);