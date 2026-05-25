document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.stack-card');

    document.querySelector('.stacks-grid').addEventListener('mousemove', (e) => {
        for(const card of cards) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }
    });
});
