/**
 * STAFF COMMITTEE DATA & RENDERING ENGINE
 * Technovegenza 2026
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // =========================================================================
    // 1. THE DATA BASE
    // =========================================================================
    const staffData = [
        // --- TIER 1: LEADERSHIP (The Big 3) ---
        {
            name: "Dr. K.A. Chinnaraju",
            role: "Chief Patron",
            designation: "Director",
            dept: "Research & Development",
            image: "director.png",
            category: "leadership"
        },
        {
            name: "Dr. K. Manikanda Subramanian",
            role: "Patron",
            designation: "Principal",
            dept: "Administration",
            image: "principal.png", // Replace with real path
            category: "leadership"
        },


        // --- TIER 2: HEADS OF DEPARTMENT (HODs) ---
        { name: "Dr. K. Pushpalatha ", role: "HOD", designation: "Professor & Head", dept: "CSE", category: "hod", image: "dean.png" },
        { name: "Dr. R. Deepa", role: "HOD", designation: "Professor & Head", dept: "IT", category: "hod", image: "it-hod.png" },
        { name: "Dr. E. Gomathi", role: "HOD", designation: "Professor & Head", dept: "AI & DS", category: "hod", image: "AIDS-hod.png" },
        { name: "Dr. D. Seenivasan", role: "HOD", designation: "Professor & Head", dept: "MECH", category: "hod", image: "mech-hod.png" },
        { name: "Dr. P. Magudeaswaran", role: "HOD", designation: "Professor & Head", dept: "CIVIL", category: "hod", image: "civil-hod.png" },
        { name: "Dr. N. Mohan Raj", role: "HOD", designation: "Professor & Head", dept: "MCT", category: "hod", image: "mct-hod.png" },
        { name: "Dr. S. Gokul", role: "HOD", designation: "Professor & Head", dept: "EEE", category: "hod", image: "eee-hod.jpg" },
        { name: "Dr. K. Velumani", role: "HOD", designation: "Professor & Head", dept: "S & H", category: "hod", image: "velumani.png" },
        { name: "Dr. A. Umaamaheswari", role: "HOD", designation: "Professor & Head", dept: "ECE", category: "hod", image: "ece-hod.jpeg" },
        { name: "Dr. S. Priyadharshini", role: "HOD", designation: "Professor & Head", dept: "MBA", category: "hod", image: "mba-hod.png" },

        // --- TIER 3: STAFF COORDINATORS ---
        { name: "Prof. S. Gomathi", role: "Coordinator", designation: "Assistant Professor", dept: "CSE", category: "coordinator", image: "gomathi.png" },
        { name: "Prof. M. Rohini", role: "Coordinator", designation: "Assistant Professor", dept: "CSE", category: "coordinator", image: "rohini.png" },
        { name: "Prof. K. Thenmozhi", role: "Coordinator", designation: "Associate Professor", dept: "CSE", category: "coordinator", image: "thenmozhi.png" },
        { name: "Prof. L. Saranya ", role: "Coordinator", designation: "Assistant Professor", dept: "AI & DS", category: "coordinator", image: "saranya.png" },
        { name: "Prof. Mohana Priya", role: "Coordinator", designation: "Assistant Professor", dept: "IT", category: "coordinator", image: "it-staff.png" },
        { name: "Prof. R Vaishnavi", role: "Coordinator", designation: "Assistant Professor", dept: "VLSI", category: "coordinator", image: "vlsi-staff1.jpeg" },
        { name: "Prof. S Ambika", role: "Coordinator", designation: "Assistant Professor", dept: "MBA", category: "coordinator", image: "mba-staff.jpeg" },
        { name: "Prof. K Yogeshvaran ", role: "Coordinator", designation: "Assistant Professor", dept: "ECE", category: "coordinator", image: "ece-staff.jpeg" },
        { name: "Prof. Mohan Raj", role: "Coordinator", designation: "Assistant Professor", dept: "MCT", category: "coordinator", image: "mct-staff.jpeg" },
        { name: "Prof. P Kalaivani", role: "Coordinator", designation: "Assistant Professor", dept: "CIVIL", category: "coordinator", image: "civil-staff1.png" },
        { name: "Prof. J Sundaresan", role: "Coordinator", designation: "Assistant Professor", dept: "MECH", category: "coordinator", image: "Sundaresan.png" },
        { name: "Prof. A Thiyagarajan", role: "Coordinator", designation: "Assistant Professor", dept: "EEE", category: "coordinator", image: "eee-staff.png" },
    ];


    // =========================================================================
    // 2. HELPER FUNCTIONS
    // =========================================================================

    // Function to get initials for the Fallback Avatar (e.g., "Dr. V. Selladurai" -> "VS")
    const getInitials = (name) => {
        const parts = name.split(" ");
        if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
        return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase().replace('.', '');
    };

    // Function to generate the HTML for a card
    const createCard = (member) => {
        
        // 1. Image Logic (Real Image or Digital Avatar)
        let imageHtml = '';
        if (member.image && member.image.trim() !== "") {
            imageHtml = `<img src="${member.image}" alt="${member.name}" class="profile-img w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110">`;
        } else {
            // Cool Digital Fallback
            imageHtml = `
                <div class="w-full h-full bg-gray-900 flex items-center justify-center relative overflow-hidden group-hover:bg-gray-800 transition-colors">
                    <div class="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                    <span class="text-4xl font-black font-orbitron text-gray-700 group-hover:text-gray-500 transition-colors z-10 select-none">
                        ${getInitials(member.name)}
                    </span>
                    <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
                </div>
            `;
        }


        // 2. HTML Template based on Category
        if (member.category === 'leadership') {
            // --- TIER 1 STYLE (GOLD - Compact 350px width) ---
            return `
                <div class="staff-card group relative w-full max-w-[350px] bg-black/60 backdrop-blur-md border border-yellow-500/30 hover:border-yellow-500 transition-all duration-300 hover:-translate-y-2 tier-1-glow">
                    <div class="absolute top-0 left-0 w-3 h-3 border-t border-l border-yellow-500"></div>
                    <div class="absolute top-0 right-0 w-3 h-3 border-t border-r border-yellow-500"></div>
                    <div class="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-yellow-500"></div>
                    <div class="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-yellow-500"></div>

                    <div class="h-[320px] overflow-hidden relative border-b border-white/5">
                        ${imageHtml}
                        <div class="absolute bottom-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent h-16 flex items-end justify-center pb-2">
                             <div class="bg-yellow-500 text-black text-[10px] font-bold font-orbitron px-4 py-1 rank-badge uppercase tracking-widest">
                                ${member.role}
                            </div>
                        </div>
                    </div>

                    <div class="p-6 text-center">
                        <h3 class="text-xl font-bold font-orbitron text-white mb-1 group-hover:text-yellow-400 transition-colors">${member.name}</h3>
                        <p class="text-yellow-500/80 font-tech uppercase tracking-widest text-[10px] mb-2">${member.designation}</p>
                        <div class="h-px w-10 bg-white/20 mx-auto my-3"></div>
                    </div>
                </div>
            `;
        } 
        
        else if (member.category === 'hod') {
            // --- TIER 2 STYLE (CYAN - Vertical Grid) ---
            return `
                <div class="staff-card group relative bg-black/40 backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1 tier-2-glow overflow-hidden rounded-sm">
                    <div class="h-56 overflow-hidden relative border-b border-cyan-500/20">
                         ${imageHtml}
                         <div class="absolute top-2 right-2 bg-black/80 backdrop-blur-md px-2 py-1 border border-cyan-500/50 text-[10px] text-cyan-400 font-tech">HOD</div>
                    </div>
                    <div class="p-5 text-center">
                        <h4 class="text-lg font-bold font-orbitron text-white leading-tight mb-1 group-hover:text-cyan-300 transition">${member.name}</h4>
                        <p class="text-[10px] text-cyan-500 font-tech uppercase tracking-widest mb-1">${member.dept}</p>
                        <p class="text-xs text-gray-500">${member.designation}</p>
                    </div>
                </div>
            `;
        } 
        
        else {
            // --- TIER 3 STYLE (PURPLE - SAME SIZE AS HOD) ---
            // Changed structure to match HOD, but kept Purple colors
            return `
                <div class="staff-card group relative bg-black/40 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400 transition-all duration-300 hover:-translate-y-1 tier-3-glow overflow-hidden rounded-sm">
                    <div class="h-56 overflow-hidden relative border-b border-purple-500/20">
                         ${imageHtml}
                         <div class="absolute top-2 right-2 bg-black/80 backdrop-blur-md px-2 py-1 border border-purple-500/50 text-[10px] text-purple-400 font-tech">${member.role}</div>
                    </div>
                    <div class="p-5 text-center">
                        <h4 class="text-lg font-bold font-orbitron text-white leading-tight mb-1 group-hover:text-purple-300 transition">${member.name}</h4>
                        <p class="text-[10px] text-purple-500 font-tech uppercase tracking-widest mb-1">${member.dept}</p>
                        <p class="text-xs text-gray-500">${member.designation}</p>
                    </div>
                </div>
            `;
        }
    };


    // =========================================================================
    // 3. INJECTION ENGINE
    // =========================================================================
    
    const leadershipContainer = document.getElementById('leadership-grid');
    const hodContainer = document.getElementById('hod-grid');
    const coordinatorContainer = document.getElementById('coordinator-grid');

    // Clear containers
    if(leadershipContainer) leadershipContainer.innerHTML = '';
    if(hodContainer) hodContainer.innerHTML = '';
    if(coordinatorContainer) coordinatorContainer.innerHTML = '';

    // Loop through data and inject
    staffData.forEach(member => {
        const cardHTML = createCard(member);
        
        if (member.category === 'leadership') {
            if(leadershipContainer) leadershipContainer.innerHTML += cardHTML;
        } else if (member.category === 'hod') {
            if(hodContainer) hodContainer.innerHTML += cardHTML;
        } else {
            if(coordinatorContainer) coordinatorContainer.innerHTML += cardHTML;
        }
    });

    console.log(`Staff Data Loaded: ${staffData.length} profiles rendered.`);
});