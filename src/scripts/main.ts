/* Interacciones de Ilo Nature: cabecera, menú móvil, aparición al hacer scroll y carrusel. */

function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!toggle || !menu) return;

  const pageRegions = document.querySelectorAll<HTMLElement>('main, footer');
  const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]'));
  let isOpen = false;

  menu.inert = true;
  menu.setAttribute('aria-hidden', 'true');

  const setMenu = (open: boolean) => {
    isOpen = open;
    document.body.classList.toggle('is-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    pageRegions.forEach((region) => {
      region.inert = open;
    });

    if (open) {
      window.setTimeout(() => links[0]?.focus({ preventScroll: true }), 80);
    } else {
      toggle.focus({ preventScroll: true });
    }
  };

  toggle.addEventListener('click', () => setMenu(!isOpen));

  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen) setMenu(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
      setMenu(false);
    }
  });

  const desktop = window.matchMedia('(min-width: 921px)');
  desktop.addEventListener('change', (event) => {
    if (event.matches && isOpen) setMenu(false);
  });
}

function initReveal(): void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  if (elements.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );

  elements.forEach((element) => observer.observe(element));
}

function initCarousel(): void {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root) return;

  const viewport = root.querySelector<HTMLElement>('[data-carousel-viewport]');
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  if (!viewport || !track) return;

  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-carousel-tab]'));
  // El estado y el botón de pausa viven en la cabecera del catálogo, fuera del carrusel.
  const toggle = document.querySelector<HTMLButtonElement>('[data-carousel-toggle]');
  const status = document.querySelector<HTMLElement>('[data-carousel-status]');
  const count = slides.length;
  if (count === 0) return;

  const duration = Math.max(2000, Number(root.dataset.duration) || 6000);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)');

  let current = 0;
  let progress = 0;
  let lastTime = performance.now();

  let userPaused = false;
  let hoverPaused = false;
  let focusPaused = false;
  let dragging = false;
  let inView = true;

  // Estado del arrastre
  let pointerId: number | null = null;
  let startX = 0;
  let startY = 0;
  let dragDelta = 0;
  let dragStartTime = 0;
  let horizontalDrag = false;

  const setProgress = (value: number) => {
    progress = value;
    root.style.setProperty('--progress', String(Math.min(Math.max(value, 0), 1)));
  };

  const syncSlideState = () => {
    slides.forEach((slide, index) => {
      const active = index === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
    });

    tabs.forEach((tab, index) => {
      const active = index === current;
      tab.classList.toggle('is-active', active);
      if (active) {
        tab.setAttribute('aria-current', 'true');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  };

  const getOffset = (): number => {
    const trackStyle = window.getComputedStyle(track);
    const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap || '0') || 0;
    const slideWidth = slides[0].getBoundingClientRect().width;
    const viewportWidth = viewport.clientWidth;
    const rawOffset = current * (slideWidth + gap) + slideWidth / 2 - viewportWidth / 2;
    const maxOffset = Math.max(0, track.scrollWidth - viewportWidth);
    return Math.min(Math.max(rawOffset, 0), maxOffset);
  };

  const updatePosition = (animate = true, delta = 0) => {
    const offset = getOffset();
    track.style.transition = animate && !dragging ? '' : 'none';
    track.style.transform = `translate3d(${Math.round(-offset + delta)}px, 0, 0)`;
  };

  const updateControls = () => {
    const reduced = reduceMotion.matches;
    if (status) {
      status.textContent = reduced
        ? 'Recorrido manual'
        : userPaused
          ? 'En pausa'
          : 'Recorrido automático';
    }
    if (toggle) {
      toggle.hidden = reduced;
      toggle.setAttribute('aria-pressed', String(userPaused));
      toggle.setAttribute(
        'aria-label',
        userPaused ? 'Reanudar recorrido automático' : 'Pausar recorrido automático'
      );
    }
  };

  const goTo = (index: number, resetProgress = true) => {
    current = ((index % count) + count) % count;
    dragDelta = 0;
    dragging = false;
    root.classList.remove('is-dragging');
    syncSlideState();
    if (resetProgress) setProgress(0);
    lastTime = performance.now();
    // Forzamos un reflow para que la transición se aplique tras un arrastre.
    void track.offsetWidth;
    updatePosition(true);
  };

  const isPaused = (): boolean =>
    reduceMotion.matches ||
    userPaused ||
    hoverPaused ||
    focusPaused ||
    dragging ||
    !inView ||
    document.hidden;

  const tick = (now: number) => {
    window.requestAnimationFrame(tick);
    const delta = Math.min(Math.max(now - lastTime, 0), 120);
    lastTime = now;

    if (isPaused()) return;

    const next = progress + delta / duration;
    if (next >= 1) {
      goTo(current + 1);
    } else {
      setProgress(next);
    }
  };

  // Mejora progresiva: sin JS el carrusel queda como una tira desplazable.
  root.dataset.enhanced = 'true';
  syncSlideState();
  updateControls();
  updatePosition(false);
  setProgress(0);

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const index = Number(tab.dataset.index) || 0;
      goTo(index);

      // En pantallas apiladas las pestañas quedan bajo la diapositiva: si su parte
      // superior ya está oculta, acompañamos al visitante de vuelta al producto.
      const top = viewport.getBoundingClientRect().top;
      const headerHeight =
        Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76;
      if (top < headerHeight) {
        window.scrollTo({
          top: Math.max(0, window.scrollY + top - headerHeight - 12),
          behavior: reduceMotion.matches ? 'auto' : 'smooth',
        });
      }
    });
  });

  toggle?.addEventListener('click', () => {
    userPaused = !userPaused;
    lastTime = performance.now();
    updateControls();
  });

  // Pausa al pasar el ratón o al enfocar el contenido de una diapositiva.
  root.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && hoverCapable.matches) {
      hoverPaused = true;
      lastTime = performance.now();
    }
  });
  root.addEventListener('pointerleave', () => {
    hoverPaused = false;
    lastTime = performance.now();
  });

  viewport.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement | null;
    // Un clic de ratón sobre la zona de arrastre no debe pausar el recorrido:
    // solo cuenta el foco visible de teclado.
    let keyboardFocus = true;
    try {
      keyboardFocus = Boolean(target?.matches(':focus-visible'));
    } catch {
      keyboardFocus = true;
    }
    if (!keyboardFocus) return;
    focusPaused = true;
    lastTime = performance.now();
  });
  viewport.addEventListener('focusout', (event) => {
    const next = event.relatedTarget as Node | null;
    if (!next || !viewport.contains(next)) {
      focusPaused = false;
      lastTime = performance.now();
    }
  });

  // Deslizamiento con ratón, lápiz o dedo (sin flechas visibles).
  const cancelDrag = () => {
    pointerId = null;
    dragging = false;
    horizontalDrag = false;
    dragDelta = 0;
    root.classList.remove('is-dragging');
    track.style.transition = '';
    updatePosition(true);
    lastTime = performance.now();
  };

  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button')) return;

    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    dragDelta = 0;
    dragStartTime = performance.now();
    horizontalDrag = false;
    dragging = true;
    lastTime = performance.now();

    try {
      viewport.setPointerCapture(event.pointerId);
    } catch {
      // El navegador puede rechazar la captura en casos esquina; el arrastre sigue funcionando.
    }
  });

  viewport.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointerId) return;

    const dx = event.clientX - startX;
    const dy = event.clientY - startY;

    if (!horizontalDrag) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        cancelDrag();
        return;
      }
      horizontalDrag = true;
      dragStartTime = performance.now();
      root.classList.add('is-dragging');
      track.style.transition = 'none';
    }

    if (event.pointerType === 'mouse') event.preventDefault();
    dragDelta = dx;
    updatePosition(false, dragDelta);
  });

  const finishDrag = (event: PointerEvent, cancelled: boolean) => {
    if (event.pointerId !== pointerId) return;

    const elapsed = Math.max(1, performance.now() - dragStartTime);
    const velocity = dragDelta / elapsed;
    const threshold = Math.min(110, slides[0].getBoundingClientRect().width * 0.14);
    const wasHorizontal = horizontalDrag;

    pointerId = null;
    dragging = false;
    horizontalDrag = false;
    root.classList.remove('is-dragging');

    if (cancelled || !wasHorizontal) {
      dragDelta = 0;
      track.style.transition = '';
      updatePosition(true);
      lastTime = performance.now();
      return;
    }

    if (dragDelta > threshold || (dragDelta > 24 && velocity > 0.45)) {
      goTo(current - 1);
    } else if (dragDelta < -threshold || (dragDelta < -24 && velocity < -0.45)) {
      goTo(current + 1);
    } else {
      dragDelta = 0;
      track.style.transition = '';
      void track.offsetWidth;
      updatePosition(true);
    }

    lastTime = performance.now();
  };

  viewport.addEventListener('pointerup', (event) => finishDrag(event, false));
  viewport.addEventListener('pointercancel', (event) => finishDrag(event, true));

  // Navegación con teclado cuando el foco está dentro del carrusel.
  root.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(current - 1);
    } else if (event.key === 'Home' && event.target === viewport) {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End' && event.target === viewport) {
      event.preventDefault();
      goTo(count - 1);
    }
  });

  // Solo avanza cuando el carrusel está a la vista.
  if ('IntersectionObserver' in window) {
    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        lastTime = performance.now();
      },
      { threshold: 0.12 }
    );
    viewObserver.observe(root);
  }

  document.addEventListener('visibilitychange', () => {
    lastTime = performance.now();
  });

  const handleResize = () => {
    if (!dragging) updatePosition(false);
  };

  window.addEventListener('resize', handleResize);
  if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(viewport);
  }

  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) setProgress(0);
    lastTime = performance.now();
    updateControls();
  });

  window.requestAnimationFrame(tick);
}

function initCatalogList(): void {
  const root = document.querySelector<HTMLElement>('[data-catalog-directory]');
  if (!root) return;

  const form = root.querySelector<HTMLFormElement>('[data-catalog-form]');
  const grid = root.querySelector<HTMLElement>('[data-catalog-grid]');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-product-card]'));
  if (!form || !grid || cards.length === 0) return;

  const search = root.querySelector<HTMLInputElement>('[data-filter-name]');
  const sortInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="sort"]'));
  const categoryInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="category"]'));
  const resetButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-catalog-reset]'));
  const count = root.querySelector<HTMLElement>('[data-catalog-count]');
  const empty = root.querySelector<HTMLElement>('[data-catalog-empty]');

  interface CatalogItem {
    card: HTMLElement;
    name: string;
    price: number;
    category: string;
    order: number;
  }

  const normalize = (value: string): string =>
    value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  const items: CatalogItem[] = cards.map((card, index) => ({
    card,
    name: normalize(card.dataset.name ?? ''),
    price: Number(card.dataset.price) || 0,
    category: card.dataset.category ?? '',
    order: Number(card.dataset.order ?? index),
  }));

  const total = items.length;
  const totalLabel = total === 1 ? 'producto' : 'productos';
  const byName = (a: CatalogItem, b: CatalogItem): number =>
    a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }) || a.order - b.order;

  const apply = (): void => {
    const query = normalize(search?.value ?? '');
    const sort = sortInputs.find((input) => input.checked)?.value ?? '';
    const categories = new Set(
      categoryInputs.filter((input) => input.checked).map((input) => input.value)
    );

    const filtered = items.filter((item) => {
      const matchesName = !query || item.name.includes(query);
      const matchesCategory = categories.size === 0 || categories.has(item.category);
      return matchesName && matchesCategory;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price || a.order - b.order;
        case 'price-desc':
          return b.price - a.price || a.order - b.order;
        case 'name-asc':
          return byName(a, b);
        case 'name-desc':
          return byName(b, a);
        default:
          return a.order - b.order;
      }
    });

    const visible = new Set(sorted.map((item) => item.card));
    const ordered = [...sorted, ...items.filter((item) => !visible.has(item.card))];
    items.forEach((item) => {
      item.card.hidden = !visible.has(item.card);
    });
    ordered.forEach((item) => grid.appendChild(item.card));

    if (count) {
      count.textContent =
        sorted.length === total
          ? `${total} ${totalLabel}`
          : `${sorted.length} de ${total} ${totalLabel}`;
    }
    if (empty) empty.hidden = sorted.length > 0;
    grid.hidden = sorted.length === 0;
  };

  const resetFilters = (): void => {
    if (search) search.value = '';
    sortInputs.forEach((input) => {
      input.checked = false;
    });
    categoryInputs.forEach((input) => {
      input.checked = false;
    });
    apply();
  };

  form.addEventListener('submit', (event) => event.preventDefault());
  search?.addEventListener('input', apply);
  search?.addEventListener('search', apply);
  sortInputs.forEach((input) => input.addEventListener('change', apply));
  categoryInputs.forEach((input) => input.addEventListener('change', apply));

  resetButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const insideEmptyState = Boolean(button.closest('[data-catalog-empty]'));
      resetFilters();
      if (insideEmptyState) search?.focus();
    });
  });

  apply();
}

initHeader();
initMobileMenu();
initReveal();
initCarousel();
initCatalogList();
