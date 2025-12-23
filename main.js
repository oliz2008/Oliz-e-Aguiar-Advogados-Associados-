
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    const dropToggles = document.querySelectorAll('.drop-toggle');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            const expanded = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-expanded', String(!expanded));
            hamburger.classList.toggle('active');
            nav.classList.toggle('open');
        });
    }

    // Dropdown acessível no mobile
    dropToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!expanded));
            toggle.parentElement.classList.toggle('open');
        });
    });
    // Drop-down da nav (desktop e mobile)
    document.querySelectorAll('.has-drop').forEach((item) => {
        const toggle = item.querySelector('.drop-toggle');
        const menu = item.querySelector('.drop-menu');

        // Abrir/fechar via clique
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = menu.style.display === 'block';
            closeAllDrops();
            if (!open) {
                menu.style.display = 'block';
                toggle.setAttribute('aria-expanded', 'true');
            } else {
                menu.style.display = 'none';
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Hover (apenas desktop)
        item.addEventListener('mouseenter', () => {
            if (window.matchMedia('(min-width: 641px)').matches) {
                menu.style.display = 'block';
                toggle.setAttribute('aria-expanded', 'true');
            }
        });
        item.addEventListener('mouseleave', () => {
            if (window.matchMedia('(min-width: 641px)').matches) {
                menu.style.display = 'none';
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    function closeAllDrops() {
        document.querySelectorAll('.drop-menu').forEach((m) => (m.style.display = 'none'));
        document.querySelectorAll('.drop-toggle').forEach((t) => t.setAttribute('aria-expanded', 'false'));
    }

    document.addEventListener('click', closeAllDrops)
});

 const buttons = document.querySelectorAll('.toggle-btn');
    const boxes   = document.querySelectorAll('.collapsible');

    buttons.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        const box = boxes[index];
        const isOpen = btn.getAttribute('aria-expanded') === 'true';

        // Fecha todas e restaura nomes originais
        boxes.forEach(b => b.style.maxHeight = '0');
        buttons.forEach(b => {
          b.setAttribute('aria-expanded','false');
          b.textContent = b.dataset.original; // volta ao nome original
        });

        // Abre apenas a clicada, se não estava aberta
        if (!isOpen) {
          box.style.maxHeight = box.scrollHeight + 'px';
          btn.setAttribute('aria-expanded','true');
          btn.textContent = 'Ver menos';
        }
      });
    });