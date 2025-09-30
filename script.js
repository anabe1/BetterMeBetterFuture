// Placeholder data for inspiration matches
const inspirationData = [
    {
        name: "Marie Curie",
        image: "https://via.placeholder.com/120x120/ff6b6b/ffffff?text=MC",
        bio: "Nobel Prize winner in Physics and Chemistry. She broke barriers in science and showed that determination and curiosity can change the world. Her legacy reminds us that knowledge is the most powerful tool for progress."
    },
    {
        name: "Steve Jobs",
        image: "https://via.placeholder.com/120x120/ffa726/ffffff?text=SJ",
        bio: "Visionary entrepreneur who revolutionized technology and design. He believed in thinking different and pursuing perfection. His story teaches us that innovation comes from combining technology with liberal arts."
    },
    {
        name: "Maya Angelou",
        image: "https://via.placeholder.com/120x120/38d9a9/ffffff?text=MA",
        bio: "Renowned poet and civil rights activist. She overcame tremendous challenges to become one of the most influential voices of her generation. Her words remind us that we can rise above any circumstance."
    },
    {
        name: "Leonardo da Vinci",
        image: "https://via.placeholder.com/120x120/ff9800/ffffff?text=LV",
        bio: "Renaissance genius who mastered art, science, and invention. He embodied curiosity and creativity, showing us that learning never stops. His notebooks remind us to question everything and create fearlessly."
    },
    {
        name: "Oprah Winfrey",
        image: "./OprahWinfrey.jpeg",
        bio: "Media mogul and philanthropist who built an empire from humble beginnings. She shows us the power of authenticity, empathy, and lifting others up. Her journey proves that our stories can inspire millions."
    }
];

// Career path templates
const careerPaths = {
    "ceo": [
        { title: "Education Foundation", description: "Complete bachelor's degree in business, economics, or relevant field", skills: "Leadership fundamentals, analytical thinking, communication" },
        { title: "Early Career Experience", description: "Gain 3-5 years in entry-level management or consulting roles", skills: "Team management, strategic thinking, industry knowledge" },
        { title: "Middle Management", description: "Progress to department head or senior manager positions", skills: "P&L responsibility, cross-functional leadership, decision making" },
        { title: "Executive Preparation", description: "Serve as VP or C-suite in smaller company or division head", skills: "Vision setting, stakeholder management, crisis leadership" },
        { title: "CEO Role", description: "Lead organization as Chief Executive Officer", skills: "Corporate governance, investor relations, organizational transformation" }
    ],
    "designer": [
        { title: "Design Education", description: "Study graphic design, UX/UI, or related creative field", skills: "Design principles, software proficiency, creative thinking" },
        { title: "Portfolio Development", description: "Build strong portfolio through projects and internships", skills: "Adobe Creative Suite, prototyping, user research" },
        { title: "Junior Designer", description: "Start as junior designer at agency or in-house team", skills: "Client communication, design systems, collaboration" },
        { title: "Senior Designer", description: "Lead design projects and mentor junior team members", skills: "Project management, design strategy, team leadership" },
        { title: "Design Director", description: "Oversee design vision and strategy for organization", skills: "Business acumen, creative direction, stakeholder alignment" }
    ],
    "doctor": [
        { title: "Pre-Medical Education", description: "Complete bachelor's degree with pre-med requirements", skills: "Science fundamentals, research experience, MCAT preparation" },
        { title: "Medical School", description: "4-year medical degree program", skills: "Clinical knowledge, patient care, medical ethics" },
        { title: "Residency Training", description: "3-7 years specialized training in chosen field", skills: "Specialized expertise, clinical decision making, patient management" },
        { title: "Board Certification", description: "Pass specialty board examinations", skills: "Advanced clinical skills, continuous learning, professional standards" },
        { title: "Practice Medicine", description: "Work as licensed physician in chosen specialty", skills: "Patient care excellence, medical leadership, lifelong learning" }
    ]
};

// Education path templates
const educationPaths = {
    "harvard": {
        elementary: "Focus on strong academics, reading, and critical thinking skills",
        middle: "Advanced coursework, leadership activities, community service",
        high: "AP courses, SAT prep, exceptional extracurriculars, leadership roles",
        requirements: "Top 1% GPA, 1500+ SAT, exceptional essays, unique achievements"
    },
    "mit": {
        elementary: "Strong math and science foundation, problem-solving focus",
        middle: "Advanced STEM courses, science fairs, coding introduction",
        high: "AP Calculus, Physics, Chemistry, research projects, STEM competitions",
        requirements: "Perfect/near-perfect grades in STEM, 1550+ SAT, research experience"
    },
    "stanford": {
        elementary: "Well-rounded education with creativity and innovation focus",
        middle: "Leadership development, diverse interests, academic excellence",
        high: "Rigorous coursework, entrepreneurial projects, social impact initiatives",
        requirements: "Academic excellence, leadership, innovation, compelling personal story"
    }
};

// Photo upload handler
document.getElementById('photo-upload').addEventListener('change', function(e) {
    if (e.target.files && e.target.files[0]) {
        // Simulate processing time
        setTimeout(() => {
            displayInspirationMatch();
        }, 1500);
    }
});

function displayInspirationMatch() {
    // For demo purposes, always show Oprah Winfrey
    const oprahMatch = inspirationData.find(person => person.name === "Oprah Winfrey");
    const resultDiv = document.getElementById('inspiration-result');
    const imageElement = document.getElementById('matched-image');
    
    // Set image source
    imageElement.src = oprahMatch.image;
    
    // Add error handling for image loading
    imageElement.onerror = function() {
        // Fallback to a placeholder if local image doesn't exist
        this.src = "https://via.placeholder.com/120x120/e91e63/ffffff?text=OW";
        console.log("Local image not found, using placeholder");
    };
    
    // Set other content
    document.getElementById('matched-name').textContent = oprahMatch.name;
    document.getElementById('matched-bio').textContent = oprahMatch.bio;
    
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function generateCareerPath() {
    const careerInput = document.getElementById('career-input').value.toLowerCase().trim();
    const resultDiv = document.getElementById('career-result');
    const stepsContainer = document.getElementById('career-steps');
    
    if (!careerInput) {
        alert('Please enter a career goal!');
        return;
    }
    
    // Find matching career path or use generic path
    let steps = careerPaths[careerInput] || careerPaths['ceo']; // Default to CEO path
    
    // If no exact match, create a generic path
    if (!careerPaths[careerInput]) {
        steps = [
            { title: "Education & Foundation", description: `Study relevant field for ${careerInput}`, skills: "Core knowledge, fundamentals, networking" },
            { title: "Entry Level", description: `Start in junior ${careerInput} role`, skills: "Practical experience, skill development, mentorship" },
            { title: "Skill Development", description: "Gain expertise and take on more responsibility", skills: "Advanced skills, leadership, specialization" },
            { title: "Senior Role", description: `Advance to senior ${careerInput} position`, skills: "Strategic thinking, team leadership, industry expertise" },
            { title: "Expert Level", description: `Become recognized expert in ${careerInput} field`, skills: "Thought leadership, innovation, mentoring others" }
        ];
    }
    
    stepsContainer.innerHTML = '';
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'step';
        stepDiv.setAttribute('data-step', index + 1);
        stepDiv.innerHTML = `
            <h4>${step.title}</h4>
            <p>${step.description}</p>
            <div class="skills"><strong>Key Skills:</strong> ${step.skills}</div>
        `;
        stepsContainer.appendChild(stepDiv);
    });
    
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function generateEducationPath() {
    const childAge = parseInt(document.getElementById('child-age').value);
    const targetUniversity = document.getElementById('target-university').value.toLowerCase().trim();
    const resultDiv = document.getElementById('education-result');
    const stepsContainer = document.getElementById('education-steps');
    
    if (!childAge || !targetUniversity) {
        alert('Please enter both child age and target university!');
        return;
    }
    
    if (childAge < 3 || childAge > 18) {
        alert('Please enter an age between 3 and 18!');
        return;
    }
    
    // Find university template or use generic
    const universityKey = Object.keys(educationPaths).find(key => 
        targetUniversity.includes(key) || key.includes(targetUniversity)
    ) || 'harvard';
    
    const pathTemplate = educationPaths[universityKey];
    
    const steps = [];
    
    // Generate age-appropriate steps
    if (childAge <= 10) {
        steps.push({
            title: `Elementary Years (Age ${childAge}-10)`,
            description: pathTemplate.elementary,
            timeline: `${11 - childAge} years remaining`
        });
    }
    
    if (childAge <= 13) {
        steps.push({
            title: `Middle School (Age 11-13)`,
            description: pathTemplate.middle,
            timeline: childAge <= 10 ? "After elementary" : `${14 - childAge} years remaining`
        });
    }
    
    if (childAge <= 18) {
        steps.push({
            title: `High School (Age 14-18)`,
            description: pathTemplate.high,
            timeline: childAge <= 13 ? "After middle school" : `${19 - childAge} years remaining`
        });
    }
    
    steps.push({
        title: "University Application",
        description: pathTemplate.requirements,
        timeline: "Senior year of high school"
    });
    
    steps.push({
        title: `${targetUniversity.charAt(0).toUpperCase() + targetUniversity.slice(1)} Success`,
        description: "Maintain excellence, pursue passions, and prepare for future career",
        timeline: "4+ years of university"
    });
    
    stepsContainer.innerHTML = '';
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'step';
        stepDiv.setAttribute('data-step', index + 1);
        stepDiv.innerHTML = `
            <h4>${step.title}</h4>
            <p>${step.description}</p>
            <div class="skills"><strong>Timeline:</strong> ${step.timeline}</div>
        `;
        stepsContainer.appendChild(stepDiv);
    });
    
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}