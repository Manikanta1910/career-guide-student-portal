document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Navigation and Section Switching (Includes Animation Logic) ---
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    const setActiveSection = (targetId) => {
        sections.forEach(section => {
            section.classList.remove('active', 'animate-in'); // Reset animation state
            section.setAttribute('hidden', 'true');
        });
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.removeAttribute('hidden');
            
            // New Animation Trigger: Apply the animation class
            // Use a slight delay to ensure the browser registers the state change before animating
            setTimeout(() => {
                targetSection.classList.add('animate-in');
            }, 10);
        }

        navItems.forEach(item => item.classList.remove('active'));
        const activeNavItem = document.querySelector(`[href="${targetId}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href');
            setActiveSection(targetId);
            document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Initialize the home section as active with animation
    setActiveSection('#home');

    // --- 2. Tab Switching (After 10th / After Intermediate) ---
    const tabButtons = document.querySelectorAll('.tab'); 
    const tabPanels = document.querySelectorAll('.tab-panel'); 

    const setupTabEventListeners = () => {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTabId = button.getAttribute('data-tab');

                // Deactivate all tabs
                tabButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-selected', 'false');
                });
                
                // Activate clicked tab
                button.classList.add('active');
                button.setAttribute('aria-selected', 'true');

                // Hide all panels
                tabPanels.forEach(panel => {
                    panel.classList.remove('active');
                    panel.setAttribute('hidden', 'true');
                });
                
                // Show target panel
                const targetPanel = document.getElementById(targetTabId);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                    targetPanel.removeAttribute('hidden');
                }
                
                // Clear search and re-filter for the new tab content
                document.getElementById('careerSearch').value = '';
                filterCareerCards(''); 
            });
        });
    };
    setupTabEventListeners();


    // --- 3. Career Search Functionality ---
    const careerSearch = document.getElementById('careerSearch');

    const filterCareerCards = (searchText) => {
        const query = searchText.toLowerCase();
        
        // Find the currently active tab panel
        const activePanel = document.querySelector('.tab-panel.active');

        if (!activePanel) return; 

        const cardsInActiveTab = activePanel.querySelectorAll('.career-card');
        
        cardsInActiveTab.forEach(card => {
            const keywords = card.getAttribute('data-keywords').toLowerCase();
            const title = card.querySelector('h3').textContent.toLowerCase();

            if (title.includes(query) || keywords.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    };

    careerSearch.addEventListener('input', (e) => {
        filterCareerCards(e.target.value);
    });

    // --- 4. Details Toggle Functionality (for showing/hiding details) ---
    const detailsToggles = document.querySelectorAll('.details-toggle');

    detailsToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const detailsContent = toggle.nextElementSibling; 

            if (detailsContent && detailsContent.classList.contains('career-details')) {
                if (detailsContent.style.display === 'block') {
                    detailsContent.style.display = 'none';
                    toggle.textContent = 'Details +';
                } else {
                    detailsContent.style.display = 'block';
                    toggle.textContent = 'Details -';
                }
            }
        });
    });

    // --- 5. Hobby Quiz Logic and Results (Expanded careerMap) ---
    const quizForm = document.getElementById('hobbyQuizForm');
    const resultDiv = document.getElementById('quizResult');
    const socialShare = document.getElementById('socialShare');

    // **EXPANDED: Map hobbies to career suggestions**
   const careerMap = {
    creative: ["Design (UI/UX, Graphic)", "Media & Journalism", "Architecture", "Fine Arts", "Film & Photography", "Animation"],
    technical: ["Engineering (IT, ECE)", "Data Science/Analytics", "Technical Writing", "BCA / MCA", "Hardware Networking", "Robotics"],
    social: ["Civil Services (IAS/IPS)", "Teaching (B.Ed)", "Counselling", "Social Work", "Law (CLAT)","Doctor", "Hotel Management"],
    business: ["Commerce (B.Com/CA)", "Marketing/Sales", "Entrepreneurship", "Management (MBA)", "Banking & Finance", "Actuarial Science"],
    nature: ["Agriculture/Horticulture", "Forest Service", "Environmental Science", "Veterinary Science", "Dairy Farming", "Zoology"],
    science: ["Research Scientist", "Medicine (MBBS, NEET)", "Pharmacy (B.Pharm)", "Biotech", "Paramedical", "Pure Sciences (M.Sc)"],
    teaching: ["Teaching & Mentoring", "B.Ed", "D.Ed", "P.G", "Professor", "Related Teaching Fields"],
    "sports &fitness": ["Professional Athlete", "Fitness Trainer", "Physiotherapist", "Sports Coach", "Nutritionist"],
    "music/perfoming": ["Musician", "Singer", "Actor", "Dancer", "Media Content Creator"]
};


    const calculateResult = (e) => {
        e.preventDefault();
        const checkboxes = document.querySelectorAll('#hobbyQuizForm input[name="hobby"]:checked');
        const selectedHobbies = Array.from(checkboxes).map(cb => cb.value);
        const suggestions = new Set();
        let htmlContent = '';

        if (selectedHobbies.length > 0) {
            selectedHobbies.forEach(hobby => {
                const mappedCareers = careerMap[hobby] || [];
                mappedCareers.forEach(career => suggestions.add(career));
            });

            const finalSuggestions = Array.from(suggestions).slice(0, 8); // Cap at 8 suggestions

            htmlContent = `
                <strong>🌟 Your Suggested Career Paths:</strong>
                <p>Based on your interests, consider these fields:</p>
                <div class="chip-container">${finalSuggestions.map(career =>
                    `<span class="chip accent-chip">${career}</span>`
                ).join("")}</div>`;

            resultDiv.innerHTML = htmlContent;
            resultDiv.style.display = 'block';
            socialShare.style.display = "flex";
        } else {
            resultDiv.style.display = "block";
            resultDiv.style.borderLeftColor = "var(--accent-color)"; 
            resultDiv.style.background = "rgba(251, 191, 36, 0.1)"; 
            resultDiv.innerHTML = `<strong>⚠️ Please select at least one hobby to get a suggestion!</strong>`;
            socialShare.style.display = "none";
        }
    }
    quizForm.addEventListener('submit', calculateResult);


    // --- 6. Contact Form Submission Handling (FRONT-END ONLY) ---
    document.getElementById("contactForm").addEventListener("submit", function (e) {
        e.preventDefault();
        
        const form = document.getElementById("contactForm");
        const submitButton = form.querySelector("button[type='submit']");

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        setTimeout(() => {
            form.innerHTML = `
                <div class="result" style="border-left: 6px solid var(--primary-color); background: rgba(59, 130, 246, 0.1); text-align: center; padding: 20px;">
                    <strong>🙏 Thank you!</strong> Your message has been received. We will get back to you soon.
                </div>`;
        }, 2000);
    });
});