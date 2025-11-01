document.addEventListener('DOMContentLoaded', () => {
    const btnDescargar = document.querySelector('.btn-descargar');
    const btnVolver = document.querySelector('.btn-volver');

    // Función para generar y descargar el PDF
    btnDescargar.addEventListener('click', () => {
        // Creamos un blob de texto simple para simular un PDF
        // En un caso real, usarías una librería como jsPDF o fpdf para generar un PDF más complejo.
        const comprobanteContent = `
            --- Comprobante de Pago ---
            
            Fecha: ${new Date().toLocaleDateString()}
            Hora: ${new Date().toLocaleTimeString()}
            
            Transacción: Pago realizado con éxito
            Monto: (Simulado) $100.000 COP
            Referencia: ABC-123-XYZ
            
            ¡Gracias por tu preferencia!
        `;

        const blob = new Blob([comprobanteContent], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'Comprobante_Pago_Nequi.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url); // Libera la URL del objeto
    });

    // Función para simular el regreso a la página anterior
    btnVolver.addEventListener('click', () => {
        // En un entorno real, window.history.back() te llevaría a la página anterior.
        // Si no hay una página anterior en el historial, o si quieres ir a una específica,
        // puedes usar window.location.href = 'url_de_la_pagina_anterior.html';
        
        // Para esta simulación, volvemos a una página de ejemplo o simplemente un alert.
        alert('Simulando volver a la página anterior...');
        // Si tuvieras una página anterior, harías:
        // window.history.back(); 
        // O para ir a una URL específica:
        // window.location.href = 'index.html'; // Por ejemplo, a tu página principal
    });
});