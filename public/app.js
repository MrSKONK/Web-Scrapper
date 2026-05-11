document.addEventListener('DOMContentLoaded', () => {
    const scrapeForm       = document.getElementById('scrapeForm');
    const urlInput         = document.getElementById('urlInput');
    const scrapeBtn        = document.getElementById('scrapeBtn');
    const statusContainer  = document.getElementById('statusContainer');
    const resultContainer  = document.getElementById('resultContainer');
    const errorContainer   = document.getElementById('errorContainer');
    const errorText        = document.getElementById('errorText');
    const downloadLink     = document.getElementById('downloadLink');
    const historyList      = document.getElementById('historyList');
    const refreshBtn       = document.getElementById('refreshBtn');
    const selectAllBtn     = document.getElementById('selectAllBtn');
    const deselectAllBtn   = document.getElementById('deselectAllBtn');
    const filterCheckboxes = document.querySelectorAll('input[name="filter"]');
    const filterChips      = document.querySelectorAll('.filter-chip');
    const themeToggle      = document.getElementById('themeToggle');

    // --- Theme dark/light ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') document.body.classList.add('dark');

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });

    // Synchroniser l'etat visuel des chips avec les checkboxes
    function syncChips() {
        filterChips.forEach(chip => {
            const cb = chip.querySelector('input[type="checkbox"]');
            chip.classList.toggle('active', cb.checked);
        });
    }

    filterCheckboxes.forEach(cb => {
        cb.addEventListener('change', syncChips);
    });

    selectAllBtn.addEventListener('click', () => {
        filterCheckboxes.forEach(cb => { cb.checked = true; });
        syncChips();
    });

    deselectAllBtn.addEventListener('click', () => {
        filterCheckboxes.forEach(cb => { cb.checked = false; });
        syncChips();
    });

    // Etat initial des chips
    syncChips();

    loadHistory();
    refreshBtn.addEventListener('click', () => {
        refreshBtn.classList.add('spinning');
        loadHistory().finally(() => refreshBtn.classList.remove('spinning'));
    });

    scrapeForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const url = urlInput.value.trim();
        if (!url) return;

        const filters = Array.from(filterCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);

        if (filters.length === 0) {
            showError('Veuillez selectionner au moins une ressource a recuperer.');
            return;
        }

        scrapeBtn.disabled = true;
        scrapeBtn.classList.add('loading');
        statusContainer.classList.remove('hidden');
        resultContainer.classList.add('hidden');
        errorContainer.classList.add('hidden');

        try {
            const response = await fetch('/api/scrape', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, filters })
            });

            const data = await response.json();

            if (response.ok) {
                downloadLink.href = data.path;
                resultContainer.classList.remove('hidden');
                urlInput.value = '';
                loadHistory();
            } else {
                showError(data.error || 'Une erreur est survenue lors du scraping.');
            }
        } catch {
            showError('Erreur de connexion au serveur.');
        } finally {
            scrapeBtn.disabled = false;
            scrapeBtn.classList.remove('loading');
            statusContainer.classList.add('hidden');
        }
    });

    async function loadHistory() {
        try {
            const response = await fetch('/api/history');
            const files = await response.json();

            historyList.innerHTML = '';

            if (files.length === 0) {
                historyList.innerHTML = `
                    <li class="history-empty">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                        <p>Aucun scraping recent</p>
                    </li>`;
                return;
            }

            files.forEach(file => {
                const li = document.createElement('li');
                const date = new Date(file.date).toLocaleString('fr-FR', {
                    day: '2-digit', month: '2-digit', year: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                });

                // Extraire le nom de domaine lisible depuis le nom de dossier
                const domainPart = file.name.split('_').slice(0, -2).join('.');

                li.innerHTML = `
                    <a href="${file.path}" target="_blank" class="history-item">
                        <div class="history-item-dot"></div>
                        <div class="history-item-content">
                            <div class="history-item-name">${domainPart || file.name}</div>
                            <div class="history-item-date">${date}</div>
                        </div>
                        <svg class="history-item-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>`;
                historyList.appendChild(li);
            });
        } catch {
            console.error('Erreur chargement historique');
        }
    }

    function showError(message) {
        errorText.textContent = message;
        errorContainer.classList.remove('hidden');
        resultContainer.classList.add('hidden');
    }
});
