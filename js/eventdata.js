/**
 * TECHNOVEGENZA 2026 - EVENT DATA CORE
 * --------------------------------------
 * Department: CSE (HECURA)
 */

const symposiumData = {
    config: {
        symposiumName: "TECHNOVEGENZA '26",
        dates: "March 2026",
        regLink: "https://forms.google.com/your-form-link",
        socials: { instagram: "#", linkedin: "#" }
    },

    departments: {
        "cse": {
            id: "cse",
            name: "Computer Science & Engineering",
            shortName: "CSE",
            themeColor: "#a855f7", // Hecura Purple
            logo: "assets/images/Logo-CSE.png", 
            tagline: "HECURA - The Digital Fortress",
            description: "Where logic meets imagination. The backbone of Technovegenza.",
            coordinator: { name: "Student Coordinator", phone: "+91 98765 43210" },
            
            events: [
                // === FLAGSHIP EVENTS ===
                {
                    id: "HCR-FS01",
                    name: "Free Fire: Kill to Earn",
                    type: "Flagship",
                    category: "Gaming",
                    venue: "III Floor (D-303)",
                    desc: "High-intensity Battle Royale where every kill earns real cash. Survival determines the final rank. Camping won't make you rich—aggression will.",
                    rules: [
                        "Mode: Battle Royale (Solo).",
                        "Every confirmed kill earns a fixed cash reward.",
                        "No emulators, hacks, or mods (Immediate Disqualification).",
                        "Teaming with opponents is strictly prohibited.",
                        "Players must use their own accounts."
                    ]
                },
                {
                    id: "HCR-FS02",
                    name: "BGMI: Eliminate & Earn",
                    type: "Flagship",
                    category: "Gaming",
                    venue: "III Floor (D-303)",
                    desc: "A high-stakes Battle Royale challenge. Eliminate opponents for cash rewards and survive to unlock bonus payouts.",
                    rules: [
                        "Map & Mode: Battle Royale (Solo).",
                        "Cash reward per kill + Survival Bonus.",
                        "Strictly Mobile only (No emulators/triggers).",
                        "Exploiting glitches or bugs is forbidden.",
                        "Organizers' decision on kills/ranking is final."
                    ]
                },
                {
                    id: "HCR-FS03",
                    name: "Checkmate Rush",
                    type: "Flagship",
                    category: "Gaming",
                    venue: "CC 2 (Lab-2)",
                    desc: "Fast-paced Blitz Chess competition. No luck, only pure logic and decision-making under extreme time pressure.",
                    rules: [
                        "Platform: Chess.com (Blitz format).",
                        "Time control announced on-spot (e.g., 3+0 or 3+2).",
                        "No engines or external assistance allowed.",
                        "Players must use their own active accounts.",
                        "Fair play violations = Immediate ban."
                    ]
                },

                // === TECHNICAL EVENTS ===
                {
                    id: "HCR-T01",
                    name: "Frontend Jam (Vibe Coding)",
                    type: "Technical",
                    category: "Coding",
                    venue: "CC3 (Lab-3)",
                    desc: "Theme-based frontend challenge. Build a visually striking, smooth-performing web interface that aligns with a specific theme.",
                    rules: [
                        "Frontend Only (No backend required).",
                        "Theme adherence is mandatory and primary judging criteria.",
                        "Any tech stack allowed (React, Vue, Vanilla JS, etc.).",
                        "No full-template copying; original work only.",
                        "Time-bound development."
                    ]
                },
                {
                    id: "HCR-T02",
                    name: "Tech Clash",
                    type: "Technical",
                    category: "Debate",
                    venue: "III Floor (D-309)",
                    desc: "Technical debate where you choose a side of a polarizing tech topic and defend it using logic, facts, and real-world examples.",
                    rules: [
                        "Choose one side only; no switching.",
                        "Arguments must be based on facts/logic, not personal attacks.",
                        "No interruptions during opponent's time.",
                        "Criticize ideas, not people.",
                        "Slang allowed if appropriate; no offensive language."
                    ]
                },
                {
                    id: "HCR-T03",
                    name: "Prompt to Pixel",
                    type: "Technical",
                    category: "AI Design",
                    venue: "CC3 (Lab-3)",
                    desc: "Recreate a specific visual design using ONLY text prompts in an AI tool. No drawing, just language mastery.",
                    rules: [
                        "Text prompts only. No image uploads/references.",
                        "Use only the provided AI tool.",
                        "Prompts must be written live.",
                        "No internet browsing for prompt libraries.",
                        "Closest resemblance to target image wins."
                    ]
                },
                {
                    id: "HCR-T04",
                    name: "Ideathon",
                    type: "Technical",
                    category: "Innovation",
                    venue: "III Floor (D-310)",
                    desc: "Identify a real-world problem and propose a creative, tech-driven solution. Focus on logic and feasibility, not coding.",
                    rules: [
                        "One solution per team/individual.",
                        "Must cover: Problem, Solution, Tech Stack, Impact.",
                        "No coding required (Conceptual or MVP).",
                        "Strict time limit for presentation.",
                        "Plagiarism leads to disqualification."
                    ]
                },
                {
                    id: "HCR-T05",
                    name: "Project Presentation",
                    type: "Technical",
                    category: "Showcase",
                    venue: "III Floor (D-310)",
                    desc: "Showcase a completed or conceptual project. Explain the 'Why' and 'How' effectively to a panel of judges.",
                    rules: [
                        "Present a fully developed or conceptual project.",
                        "Focus on clarity, technical depth, and impact.",
                        "Live demos are optional but encouraged.",
                        "Must answer judges' technical questions.",
                        "One project per entry."
                    ]
                },
                {
                    id: "HCR-T06",
                    name: "Mind Relay",
                    type: "Technical",
                    category: "Puzzle",
                    venue: "III Floor (D-310)",
                    desc: "Team-based logic relay. Solve folded-paper puzzles in sequence. You can't pass the baton until the current puzzle is solved.",
                    rules: [
                        "Only one puzzle opened at a time.",
                        "Sequential solving (Member 1 -> Member 2).",
                        "Only active member can write/solve.",
                        "No external help or devices.",
                        "Fastest team to complete all puzzles wins."
                    ]
                },
                {
                    id: "HCR-T07",
                    name: "Brand-Craft (Logo Design)",
                    type: "Technical",
                    category: "Design",
                    venue: "CC 1 (Lab-1)",
                    desc: "Design a professional logo for a given fictional brand. Tell a story through identity, values, and visual balance.",
                    rules: [
                        "Design must reflect the given brand theme.",
                        "One original logo per participant.",
                        "No pre-made templates or assets.",
                        "Must explain the concept behind the design.",
                        "Created within the allotted time."
                    ]
                },
                {
                    id: "HCR-T08",
                    name: "Bug Bash",
                    type: "Technical",
                    category: "Debugging",
                    venue: "CC 1 (Lab-1)",
                    desc: "Fix broken code containing syntax, logic, and runtime errors. Incorrect fixes trigger penalties!",
                    rules: [
                        "Fix pre-written faulty programs.",
                        "Incorrect fixes = Penalty/Mini-challenge.",
                        "No rewriting the whole code; fix existing logic.",
                        "No AI tools or internet help.",
                        "Ranked by: Bugs fixed > Accuracy > Time."
                    ]
                },
                {
                    id: "HCR-T09",
                    name: "Blind Code",
                    type: "Technical",
                    category: "Coding",
                    venue: "CC 2 (Lab-2)",
                    desc: "The monitor is OFF. You must type the code from memory/logic. One single run attempt at the end.",
                    rules: [
                        "View reference code once, then screen goes off.",
                        "Type blindly without seeing output.",
                        "Only ONE execution attempt allowed at the end.",
                        "No edits after the final run command.",
                        "Syntax accuracy and logic are key."
                    ]
                },
                {
                    id: "HCR-T10",
                    name: "Speed-Keys",
                    type: "Technical",
                    category: "Typing",
                    venue: "CC 2 (Lab-2)",
                    desc: "High-speed Monkeytype challenge. Balance raw WPM with 100% accuracy under pressure.",
                    rules: [
                        "Platform: Monkeytype (Fixed mode).",
                        "Must type text exactly as displayed.",
                        "Ranked by Accuracy first, then WPM.",
                        "No backspace/correction allowed (if specified).",
                        "Intentional spamming = Disqualification."
                    ]
                },

                // === NON-TECHNICAL EVENTS ===
                {
                    id: "HCR-NT01",
                    name: "Fake Kit (Imposter)",
                    type: "Non-Technical",
                    category: "Social Deduction",
                    venue: "III Floor (A-305)",
                    desc: "Find the Imposter who doesn't know the secret word, or blend in if you are the Imposter. A game of bluff and observation.",
                    rules: [
                        "Secret word given to all except the Imposter.",
                        "Ask indirect questions to find the odd one out.",
                        "Imposter must bluff to avoid detection.",
                        "Group votes to eliminate the suspect.",
                        "Direct revealing of the word is forbidden."
                    ]
                },
                {
                    id: "HCR-NT02",
                    name: "Meme-Forge",
                    type: "Non-Technical",
                    category: "Creativity",
                    venue: "III Floor (A-306)",
                    desc: "Create a hilarious, original meme based on a provided situation using specific templates.",
                    rules: [
                        "Use provided templates/images only.",
                        "Content must be relevant to the situation.",
                        "No offensive or discriminatory content.",
                        "Judged on Humor, Creativity, and Relevance.",
                        "Basic editing allowed."
                    ]
                },
                {
                    id: "HCR-NT03",
                    name: "Silent Signals",
                    type: "Non-Technical",
                    category: "Fun",
                    venue: "III Floor (A-307)",
                    desc: "Dumb Charades. Act out a movie/phrase without words. Your team must guess it before time runs out.",
                    rules: [
                        "No speaking, lip-syncing, or noises.",
                        "No letter/number hinting.",
                        "Team has a fixed time to guess.",
                        "Points awarded for correct guesses within time.",
                        "Skipping prompts may incur penalties."
                    ]
                },
                {
                    id: "HCR-NT04",
                    name: "Frame the Moment",
                    type: "Non-Technical",
                    category: "Photography",
                    venue: "III Floor (A-306)",
                    desc: "Capture a single photograph within the campus based on a theme. No edits, just pure composition.",
                    rules: [
                        "Theme announced on spot.",
                        "Photos must be taken within campus limits.",
                        "NO editing or filters allowed.",
                        "One submission per participant.",
                        "Judged on Storytelling and Composition."
                    ]
                },
                {
                    id: "HCR-NT05",
                    name: "Connexion",
                    type: "Non-Technical",
                    category: "Quiz",
                    venue: "III Floor (A-308)",
                    desc: "Connect the visual clues to find the movie, song, or actor. A test of lateral thinking.",
                    rules: [
                        "Sequence of images points to one answer.",
                        "One answer per team per round.",
                        "Partial answers not accepted.",
                        "No external help allowed.",
                        "Fastest correct answer wins."
                    ]
                },
                {
                    id: "HCR-NT06",
                    name: "Sticker on Forehead",
                    type: "Non-Technical",
                    category: "Fun",
                    venue: "III Floor (D-306)",
                    desc: "You have a character on your forehead. Ask Yes/No questions to figure out who you are before your opponent does.",
                    rules: [
                        "Card visible to opponent, not you.",
                        "Ask only 'Yes/No' questions.",
                        "One question per turn.",
                        "Direct questions ('Am I Batman?') allowed.",
                        "First to guess correctly wins."
                    ]
                }
            ]
        },
        "mech": {
            id: "mech",
            name: "Mechanical Engineering",
            shortName: "MECH",
            themeColor: "#f97316",
            logo: "assets/images/mech-logo.png", // Placeholder
            description: "Forging the future with gears and grit.",
            events: [] // Add Mech events similarly
        }
    }
};