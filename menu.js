<script>
  (function () {
    const menu = document.getElementById('menuPrincipal');
    if (!menu) return;

    const indicador = menu.querySelector('.menu-indicador');
    const links = menu.querySelectorAll('.menu-link');
    const activo = menu.querySelector('.menu-link.activo');
    const STORAGE_KEY = 'maydan_menu_prev';

    function calcularMedidas(el) {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const extra = el.offsetWidth * 0.1; // Mantiene el left: -10% y width: 120%
      return {
        left: el.offsetLeft - extra,
        width: el.offsetWidth * 1.2,
        top: el.offsetTop + el.offsetHeight + (0.5 - 0.1875) * rem
      };
    }

    function aplicarMedidas(m) {
      indicador.style.left = m.left + 'px';
      indicador.style.width = m.width + 'px';
      indicador.style.top = m.top + 'px';
      indicador.style.opacity = '1';
    }

    // 1. Al cargar la página, revisa si viene de otra pestaña para deslizar
    if (activo) {
      const destino = calcularMedidas(activo);
      const prevRaw = sessionStorage.getItem(STORAGE_KEY);

      if (prevRaw) {
        const prev = JSON.parse(prevRaw);
        sessionStorage.removeItem(STORAGE_KEY);

        // Posiciona primero en la pestaña anterior sin animación
        indicador.style.transition = 'none';
        aplicarMedidas(prev);
        indicador.offsetWidth; // Fuerza al navegador a registrar la posición inicial

        // En el siguiente frame, desliza suavemente hasta la página actual
        requestAnimationFrame(() => {
          indicador.style.transition = '';
          aplicarMedidas(destino);
        });
      } else {
        indicador.style.transition = 'none';
        aplicarMedidas(destino);
        indicador.offsetWidth;
        indicador.style.transition = '';
      }
    }

    // 2. Al hacer clic en cualquier enlace del menú, guarda la posición actual
    links.forEach((link) => {
      link.addEventListener('click', () => {
        if (activo) {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(calcularMedidas(activo)));
        } else {
          sessionStorage.removeItem(STORAGE_KEY);
        }
      });
    });

    // 3. Reajusta si cargan las fuentes o si se cambia el tamaño de la ventana
    function reajustar() {
      if (activo) aplicarMedidas(calcularMedidas(activo));
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(reajustar);
    }
    window.addEventListener('resize', reajustar);
  })();
</script>