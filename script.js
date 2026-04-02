document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('bento-grid');
    const root = document.documentElement;
    const toast = document.getElementById('toast');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const randomizeBtn = document.getElementById('randomize-btn');
    let toastTimeout;
    let activeFilter = 'all';

    // ─── Fisher-Yates Shuffle ──────────────────────────────────────────────
    function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    // ─── Build a single tile DOM node ──────────────────────────────────────
    function buildTile(palette) {
        const tile = document.createElement('div');
        tile.className = `palette-tile ${palette.span} visible`;
        tile.dataset.colorCount = palette.colors.length;
        tile.dataset.id = palette.id;

        // Harmony overlay on hover
        const harmonyColor = palette.colors[0];
        tile.addEventListener('mouseenter', () => {
            root.style.setProperty('--harmony-overlay', harmonyColor);
        });
        tile.addEventListener('mouseleave', () => {
            root.style.setProperty('--harmony-overlay', 'transparent');
        });

        // Build swatches
        palette.colors.forEach(color => {
            const swatch = document.createElement('div');
            swatch.className = 'color-swatch';
            swatch.style.backgroundColor = color;
            swatch.style.setProperty('--swatch-color', color);

            const hexLabel = document.createElement('div');
            hexLabel.className = 'hex-label';
            hexLabel.textContent = color.toUpperCase();
            swatch.appendChild(hexLabel);

            swatch.addEventListener('click', (e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(color.toUpperCase()).then(() => {
                    showToast(`Copied ${color.toUpperCase()}`);
                }).catch(() => {});
            });

            tile.appendChild(swatch);
        });

        return tile;
    }

    // ─── Render grid from a (possibly shuffled) palette array ──────────────
    let currentOrder = shuffle(palettes); // randomize on first load

    function renderGrid(orderedPalettes) {
        grid.innerHTML = '';
        orderedPalettes.forEach((palette, index) => {
            const tile = buildTile(palette);

            // Staggered entrance animation
            tile.style.opacity = '0';
            tile.style.transform = 'translateY(24px) scale(0.96)';
            grid.appendChild(tile);

            setTimeout(() => {
                tile.style.transition = 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
                tile.style.opacity = '1';
                tile.style.transform = 'translateY(0) scale(1)';

                // After entrance, hand off to CSS classes
                setTimeout(() => {
                    tile.style.transition = '';
                    tile.style.opacity = '';
                    tile.style.transform = '';
                    tile.classList.add('visible');
                }, 520);
            }, 40 * index);
        });

        // Apply the current filter after render
        applyFilter(activeFilter, false);
    }

    // ─── Filter Logic ──────────────────────────────────────────────────────
    function applyFilter(filter, animate = true) {
        activeFilter = filter;
        const tiles = grid.querySelectorAll('.palette-tile');

        tiles.forEach((tile, i) => {
            const count = parseInt(tile.dataset.colorCount, 10);
            const matches = filter === 'all' || count === parseInt(filter, 10);

            if (matches) {
                tile.style.display = '';
                // Tiny stagger for "reveal" feel
                const delay = animate ? i * 25 : 0;
                setTimeout(() => {
                    tile.classList.remove('hidden');
                    tile.classList.add('visible');
                }, delay);
            } else {
                tile.classList.remove('visible');
                tile.classList.add('hidden');
                setTimeout(() => {
                    // Only hide from layout after transition
                    if (tile.classList.contains('hidden')) {
                        tile.style.display = 'none';
                    }
                }, 350);
            }
        });
    }

    // ─── Wire up filter buttons ────────────────────────────────────────────
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyFilter(btn.dataset.filter);
        });
    });

    // ─── Shuffle Button ────────────────────────────────────────────────────
    randomizeBtn.addEventListener('click', () => {
        // Spin animation
        randomizeBtn.classList.add('spinning');
        setTimeout(() => randomizeBtn.classList.remove('spinning'), 460);

        currentOrder = shuffle(palettes);
        renderGrid(currentOrder);
    });

    // ─── Toast ─────────────────────────────────────────────────────────────
    function showToast(message = 'Copied to clipboard') {
        toast.textContent = message;
        if (toastTimeout) clearTimeout(toastTimeout);
        toast.classList.add('show');
        toastTimeout = setTimeout(() => toast.classList.remove('show'), 2000);
    }

    // ─── Initial Render (already shuffled) ─────────────────────────────────
    renderGrid(currentOrder);
});
