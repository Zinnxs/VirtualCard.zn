// Efeito de Tilt (Inclinação suave) nos Cards Laterais
const cards = document.querySelectorAll('.glass-card');

document.addEventListener('mousemove', (e) => {
    // Só aplica o efeito em telas grandes (Desktop)
    if (window.innerWidth > 1024) {
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;

        cards.forEach(card => {
            // Move suavemente na direção oposta ao mouse
            card.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
});

// Reset ao sair da janela
document.addEventListener('mouseleave', () => {
    cards.forEach(card => {
        card.style.transform = `translate(0, 0)`;
    });
});