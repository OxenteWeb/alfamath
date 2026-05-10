document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('whatsappBtn');
    
    // Configurações do WhatsApp
    const fone = "558796019530";
    const texto = encodeURIComponent("Olá Prof.ª Jacqueline! Quero entrar na lista de espera para o Alfamath 2026!");

    btn.addEventListener('click', () => {
        // Abre o WhatsApp em uma nova aba
        window.open(`https://wa.me/${fone}?text=${texto}`, '_blank');
    });
});