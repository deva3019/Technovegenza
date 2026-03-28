

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById('events-container');
    const filters = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('event-modal');
    const modalContent = modal.querySelector('.relative.max-w-4xl');

    // 1. RENDER ENGINE (Optimized for Mobile Performance)
    function render(filter = 'all') {
        if(!grid) return;
        grid.innerHTML = "";
        
        const data = filter === 'all' 
            ? eventDatabase 
            : eventDatabase.filter(ev => ev.type.toLowerCase() === filter.toLowerCase());
        
        data.forEach((ev, i) => {
            const card = document.createElement('div');
            card.className = "group relative bg-white/5 border border-white/10 p-5 sm:p-6 hover:border-purple-500/50 transition-all duration-500 cursor-pointer overflow-hidden active:scale-[0.98]"; // Added active scale for touch feedback
            
            card.innerHTML = `
                <div class="card-scan"></div>
                <div class="flex justify-between items-start mb-4 relative z-10">
                    <span class="font-mono-tech text-[9px] text-purple-500 tracking-widest bg-purple-500/10 border border-purple-500/20 px-2 py-1">${ev.id}</span>
                    <i class="ph ph-cpu text-purple-500/30 group-hover:text-purple-500 transition-colors text-xl"></i>
                </div>
                <h3 class="font-orbitron font-bold text-base sm:text-lg mb-2 text-gray-200 group-hover:text-white relative z-10 uppercase tracking-tight">${ev.name}</h3>
                <p class="text-[11px] sm:text-xs text-gray-500 font-tech line-clamp-2 mb-6 relative z-10">${ev.desc}</p>
                <div class="flex justify-between items-center text-[9px] sm:text-[10px] font-mono-tech uppercase relative z-10">
                    <span class="text-gray-600 border-l border-purple-500 pl-2">${ev.category}</span>
                    <span class="text-purple-500 font-bold">VIEW_DATA >></span>
                </div>
            `;
            
            // Use touchend for faster mobile response, click as fallback
            card.onclick = () => openModal(ev.id);
            grid.appendChild(card);
        });
    }

    // 2. MODAL LOGIC (With Mobile Scroll Lock)
    function openModal(id) {
        const ev = eventDatabase.find(e => e.id === id);
        if(!ev) return;

        document.getElementById('m-title').textContent = ev.name;
        document.getElementById('m-desc').textContent = ev.desc;
        document.getElementById('m-venue').textContent = ev.venue;
        document.getElementById('m-category').textContent = ev.category;
        document.getElementById('m-type').textContent = ev.formation || "Individual";
        
        const rulesList = document.getElementById('m-rules');
        rulesList.innerHTML = ev.rules.map(r => `
            <li class="flex items-start gap-3">
                <span class="text-purple-500 mt-1">▶</span>
                <span class="leading-relaxed">${r}</span>
            </li>
        `).join('');

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = ''; // Unlock background scroll
    }

    // Close on backdrop or X
    document.getElementById('close-modal').onclick = closeModal;
    document.getElementById('modal-backdrop').onclick = closeModal;

    // 3. FILTER LOGIC
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(b => b.classList.remove('tab-active', 'text-white'));
            filters.forEach(b => b.classList.add('text-gray-500'));
            
            btn.classList.add('tab-active');
            btn.classList.remove('text-gray-500');
            btn.classList.add('text-white');
            
            render(btn.dataset.filter);
        });
    });

    render();
});