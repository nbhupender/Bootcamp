document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollspy();
    initTerminalSimulator();
    initExperienceTabs();
    initMlSimulator();
    initContactForm();
});

/* ==========================================================================
   Mobile Drawer & Navigation Toggle
   ========================================================================== */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('open');
            drawer.classList.toggle('open');
        });

        drawerLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('open');
                drawer.classList.remove('open');
            });
        });
    }
}

/* ==========================================================================
   Navbar Scrollspy & Glass Sticky Behavior
   ========================================================================== */
function initScrollspy() {
    const header = document.querySelector('.navbar-wrapper');
    if (!header) return;

    window.addEventListener('scroll', () => {
        // Sticky Header Glassmorphism Toggle
        if (window.scrollY > 20) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.04)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.background = 'rgba(255, 255, 255, 0.85)';
        }
    });
}

/* ==========================================================================
   Terminal Autotypist Simulator (Hero Section - Home Page Only)
   ========================================================================== */
const terminalScripts = [
    {
        command: "python deploy_agentic_workflow.py",
        outputs: [
            { text: "[INFO] Compiling agent schema...", delay: 200, type: "info" },
            { text: "[INFO] Linking LLM client to agent toolkits...", delay: 300, type: "info" },
            { text: "[SUCCESS] Connected tools: [web_search, doc_extract, api_client]", delay: 200, type: "success" },
            { text: "[INFO] Agent operational. Resolving document QA task...", delay: 400, type: "info" },
            { text: "[SUCCESS] Executed QA loop in 45ms. Accuracy: 99.5%", delay: 300, type: "success" },
            { text: "[METRIC] Manual hours saved: 40K+ | Annualized savings: $1.0M", delay: 200, type: "progress" }
        ]
    },
    {
        command: "cat candidate_summary.json",
        outputs: [
            { text: "{\n  \"name\": \"Bhupender Singh Negi\",\n  \"role\": \"AI Solutions Engineer\",\n  \"skills\": [\"Generative AI\", \"Agentic AI\", \"MLOps\", \"FastAPI\"],\n  \"experience\": \"Fortune 500 Clients (JLL)\",\n  \"certifications\": \"Lean Six Sigma Green Belt\"\n}", delay: 800, type: "success" }
        ]
    }
];

async function initTerminalSimulator() {
    const termBody = document.getElementById('terminal-content');
    if (!termBody) return;

    let scriptIdx = 0;

    while (true) {
        termBody.innerHTML = '<span class="text-muted">$ </span><span id="typing-command"></span><span class="terminal-cursor"></span>';
        const typingSpan = document.getElementById('typing-command');
        const currentScript = terminalScripts[scriptIdx];

        // Type command
        for (let i = 0; i < currentScript.command.length; i++) {
            // Avoid errors if page changed while typing
            if (!document.getElementById('terminal-content')) return;
            typingSpan.textContent += currentScript.command[i];
            await sleep(60);
        }

        await sleep(600); // Pause after typing command

        // Render Outputs
        const cursor = termBody.querySelector('.terminal-cursor');
        if (cursor) cursor.remove(); // Remove blinking cursor from prompt line

        for (const out of currentScript.outputs) {
            if (!document.getElementById('terminal-content')) return;
            
            const line = document.createElement('div');
            line.className = 'console-line';
            
            if (out.type === 'info') line.classList.add('text-muted');
            else if (out.type === 'success') line.classList.add('console-success');
            else if (out.type === 'progress') line.classList.add('console-progress');
            
            termBody.appendChild(line);

            // Print character by character for dynamic feel or print at once for JSON
            if (out.text.includes('\n')) {
                line.style.whiteSpace = 'pre-wrap';
                line.textContent = out.text;
            } else {
                for (let i = 0; i < out.text.length; i++) {
                    if (!document.getElementById('terminal-content')) return;
                    line.textContent += out.text[i];
                    await sleep(10);
                }
            }
            await sleep(out.delay);
        }

        await sleep(5000); // Hold final output before clearing and running next command
        scriptIdx = (scriptIdx + 1) % terminalScripts.length;
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/* ==========================================================================
   Experience Segment Swapper (Experience Page Only)
   ========================================================================== */
const experienceData = {
    jll: {
        title: "Analyst",
        company: "Jones Lang LaSalle (JLL)",
        date: "July 2025 - Present",
        location: "Delhi/NCR, India",
        bullets: [
            "Accomplished $100K+ in projected annual ROI and 10,000+ automated manual hours by architecting a 20+ Node backend context-aware GenAI document processing pipeline with 90%+ precision.",
            "Optimized unstructured data extraction accuracy by engineering a custom OpenCV computer vision pipeline utilizing non-overlapping bounding-box localization algorithms.",
            "Eliminated 2,095 hours of manual operational effort annually by designing, testing, and deploying three enterprise data automation suites (Data Standardization, Real-Time Syncing, and Governance).",
            "Reduced data synchronization latency by 50% (from 1 month to 2 weeks) while maintaining 95% data fidelity by developing a high-performance distributed database syncing and automated statistical quality-check engine.",
            "Improved data freshness and machine learning model reliability by collaborating with 6+ Fortune 500 stakeholders to optimize high-throughput ETL pipelines."
        ],
        skills: ["Generative AI", "OpenCV", "ETL Pipelines", "Distributed Databases", "Python", "Data Automation"]
    },
    tecraki: {
        title: "Founding ML Engineer",
        company: "Tecraki Tech Solutions",
        date: "December 2023 - June 2025",
        location: "Delhi/NCR, India",
        bullets: [
            "Reduced per-request API latency by 50% (from 6.0s to 3.0s) by architecting a stateful multi-agent RAG system using LangGraph integrated with custom retrieval optimization and semantic memory caching.",
            "Boosted domain-specific entity extraction F1-scores by 15% by building custom data preprocessing pipelines and fine-tuning models on 10,000+ annotated medical data points.",
            "Scaled platform data ingestion capabilities from zero to production by leading end-to-end ML development for BaelCare, an agentic AI platform combining OCR and LLMs to parse unstructured clinical data.",
            "Supported high-volume batch processing and streaming workloads by deploying scalable REST APIs to serve production-ready machine learning and computer vision model inferences.",
            "Mitigated production model drift and performance degradation by establishing full-lifecycle cloud monitoring infrastructure tracking system latency, throughput, and operational metrics."
        ],
        skills: ["Generative AI", "RAG Systems", "LangGraph", "Computer Vision", "OCR Systems", "FastAPI", "Cloud Monitoring", "Python"]
    },
    hcl: {
        title: "Back End Developer",
        company: "HCL Technologies",
        date: "December 2019 - February 2020 (3 months)",
        location: "Delhi, India",
        bullets: [
            "Worked on a basic healthcare website project under the guidance of HCL professionals as part of a training program.",
            "Developed core back-end components using Python and Django, connecting the application to a relational database via SQL.",
            "Built and tested simple REST APIs for user data handling and content management.",
            "Practiced version control using Git and improved problem-solving skills through hands-on learning and team collaboration.",
            "Gained foundational experience in web development workflows, backend logic, and database integration within a healthcare context."
        ],
        skills: ["Python", "Django", "SQL", "REST APIs", "Git", "Web Development", "Backend Logic"]
    }
};

function initExperienceTabs() {
    const tabsContainer = document.getElementById('company-tabs');
    const detailsContainer = document.getElementById('experience-details');

    if (!tabsContainer || !detailsContainer) return;

    tabsContainer.addEventListener('click', (e) => {
        const targetBtn = e.target.closest('.tab-btn');
        if (!targetBtn) return;

        // Toggle Active Class on buttons
        const allButtons = tabsContainer.querySelectorAll('.tab-btn');
        allButtons.forEach(btn => btn.classList.remove('active'));
        targetBtn.classList.add('active');

        // Fetch Data and Update UI
        const companyKey = targetBtn.getAttribute('data-company');
        const data = experienceData[companyKey];

        if (data) {
            // Apply quick fade transition
            detailsContainer.style.opacity = '0';
            
            setTimeout(() => {
                let bulletsHtml = data.bullets.map(b => `<li>${b}</li>`).join('');
                let skillsHtml = data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('');

                detailsContainer.innerHTML = `
                    <div class="job-header">
                        <div>
                            <h3 class="job-title">${data.title} <span class="company-text">@ ${data.company}</span></h3>
                            <div class="job-meta">
                                <span>${data.date}</span>
                                <span class="meta-dot">•</span>
                                <span>${data.location}</span>
                            </div>
                        </div>
                    </div>
                    <ul class="job-bullets">
                        ${bulletsHtml}
                    </ul>
                    <div class="job-skills-used">
                        ${skillsHtml}
                    </div>
                `;
                detailsContainer.style.opacity = '1';
            }, 150);
        }
    });
}

/* ==========================================================================
   Interactive Machine Learning Training Simulator (Playground Page Only)
   ========================================================================== */
function initMlSimulator() {
    // Sliders & Values
    const lrSlider = document.getElementById('lr-slider');
    const epochsSlider = document.getElementById('epochs-slider');
    const batchSlider = document.getElementById('batch-slider');

    const lrVal = document.getElementById('lr-val');
    const epochsVal = document.getElementById('epochs-val');
    const batchVal = document.getElementById('batch-val');

    // Controls
    const trainBtn = document.getElementById('btn-train');
    const trainingConsole = document.getElementById('training-console');
    const trackerDot = document.getElementById('tracker-dot');

    // SVG elements
    const lossPath = document.getElementById('loss-path');
    const accPath = document.getElementById('acc-path');

    // Active chart views
    const tabLoss = document.getElementById('tab-loss');
    const tabAcc = document.getElementById('tab-acc');

    // Stats
    const currentEpochSpan = document.getElementById('current-epoch');
    const currentValueSpan = document.getElementById('current-value');

    let currentMode = 'loss'; // 'loss' or 'acc'
    let isTraining = false;
    let finalLossPoints = [];
    let finalAccPoints = [];

    if (!trainBtn) return;

    // Connect Sliders to Label outputs
    lrSlider.addEventListener('input', () => lrVal.textContent = lrSlider.value);
    epochsSlider.addEventListener('input', () => epochsVal.textContent = epochsSlider.value);
    batchSlider.addEventListener('input', () => batchVal.textContent = batchSlider.value);

    // Swap Chart Tab Viewers
    tabLoss.addEventListener('click', () => {
        if (isTraining) return;
        tabLoss.classList.add('active');
        tabAcc.classList.remove('active');
        currentMode = 'loss';
        renderSVGPaths();
    });

    tabAcc.addEventListener('click', () => {
        if (isTraining) return;
        tabAcc.classList.add('active');
        tabLoss.classList.remove('active');
        currentMode = 'acc';
        renderSVGPaths();
    });

    // Animate & update SVG Path coordinates
    function renderSVGPaths() {
        if (currentMode === 'loss') {
            lossPath.style.display = 'block';
            accPath.style.display = 'none';
            if (finalLossPoints.length > 0) {
                lossPath.setAttribute('d', buildSvgPathString(finalLossPoints));
                showTrackerDot(finalLossPoints[finalLossPoints.length - 1]);
            } else {
                lossPath.setAttribute('d', '');
                trackerDot.style.display = 'none';
            }
        } else {
            lossPath.style.display = 'none';
            accPath.style.display = 'block';
            if (finalAccPoints.length > 0) {
                accPath.setAttribute('d', buildSvgPathString(finalAccPoints));
                showTrackerDot(finalAccPoints[finalAccPoints.length - 1]);
            } else {
                accPath.setAttribute('d', '');
                trackerDot.style.display = 'none';
            }
        }
    }

    function buildSvgPathString(points) {
        if (points.length === 0) return '';
        return points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    }

    function showTrackerDot(point) {
        trackerDot.setAttribute('cx', point.x);
        trackerDot.setAttribute('cy', point.y);
        trackerDot.style.display = 'block';
    }

    // Click Train Model trigger
    trainBtn.addEventListener('click', async () => {
        if (isTraining) return;

        isTraining = true;
        trainBtn.disabled = true;
        lrSlider.disabled = true;
        epochsSlider.disabled = true;
        batchSlider.disabled = true;
        
        const lr = parseFloat(lrSlider.value);
        const epochs = parseInt(epochsSlider.value);
        const batchSize = parseInt(batchSlider.value);

        // Spin Button Icon
        const btnIcon = trainBtn.querySelector('svg');
        if (btnIcon) btnIcon.classList.add('spinning');

        // Reset visual paths & logs
        finalLossPoints = [];
        finalAccPoints = [];
        lossPath.setAttribute('d', '');
        accPath.setAttribute('d', '');
        trackerDot.style.display = 'none';
        trainingConsole.innerHTML = '';

        writeConsoleLine('>> Compiling feedforward neural network model graph...', 'info');
        await sleep(600);
        writeConsoleLine('>> Optimizer configuration loaded: Adam (Adaptive Moment Estimation)', 'info');
        writeConsoleLine(`>> Hyperparameters: LR=${lr}, BatchSize=${batchSize}, MaxEpochs=${epochs}`, 'info');
        await sleep(500);
        writeConsoleLine('>> Commencing gradient descent training loops...', 'info');
        await sleep(400);

        // Grid boundaries in the SVG
        const gridXStart = 40;
        const gridXWidth = 440;
        const gridYBottom = 180;
        const gridYHeight = 170;

        // Model loss and accuracy parameters
        let currentLoss = 0.95;
        let currentAcc = 0.12;

        for (let epoch = 1; epoch <= epochs; epoch++) {
            // Avoid errors if page changed during execution
            if (!document.getElementById('btn-train')) return;
            
            currentEpochSpan.textContent = epoch;

            // Generate realistic loss & accuracy curve adjustments
            // Loss decays exponentially
            const baseDecay = lr * 4.5;
            const noise = (Math.random() - 0.5) * 0.04 * (1 / (1 + epoch * 0.05));
            currentLoss = 0.05 + 0.9 * Math.exp(-epoch * baseDecay) + noise;
            if (currentLoss < 0.01) currentLoss = 0.01;

            // Accuracy rises logistically
            currentAcc = 0.985 - 0.86 * Math.exp(-epoch * baseDecay * 1.2) + (Math.random() - 0.5) * 0.015 * (1 / (1 + epoch * 0.05));
            if (currentAcc > 0.998) currentAcc = 0.998;
            if (currentAcc < 0.10) currentAcc = 0.10;

            // Map variables to SVG canvas points
            const x = gridXStart + (epoch / epochs) * gridXWidth;
            const lossY = gridYBottom - (currentLoss * gridYHeight);
            const accY = gridYBottom - (currentAcc * gridYHeight);

            finalLossPoints.push({ x, y: lossY, val: currentLoss });
            finalAccPoints.push({ x, y: accY, val: currentAcc });

            // Display current value in metric header
            if (currentMode === 'loss') {
                currentValueSpan.textContent = currentLoss.toFixed(4);
            } else {
                currentValueSpan.textContent = (currentAcc * 100).toFixed(2) + '%';
            }

            // Draw line up to current point
            renderSVGPaths();

            // Print status in widget console
            if (epoch === 1 || epoch % Math.max(1, Math.floor(epochs / 8)) === 0 || epoch === epochs) {
                writeConsoleLine(`Epoch ${epoch}/${epochs} -- loss: ${currentLoss.toFixed(4)} -- val_accuracy: ${currentAcc.toFixed(4)}`, 'progress');
            }

            // Variable delay based on epochs speed
            await sleep(Math.max(30, 2000 / epochs));
        }

        // Finalize Training
        writeConsoleLine('>> Training cycle complete. Model successfully optimized!', 'success');
        writeConsoleLine(`>> Saved optimized weights. Final accuracy achieved: ${(currentAcc * 100).toFixed(2)}%`, 'success');
        
        if (btnIcon) btnIcon.classList.remove('spinning');
        
        isTraining = false;
        trainBtn.disabled = false;
        lrSlider.disabled = false;
        epochsSlider.disabled = false;
        batchSlider.disabled = false;
    });

    function writeConsoleLine(text, type) {
        const line = document.createElement('div');
        line.className = 'console-line';
        if (type === 'info') line.classList.add('console-info');
        else if (type === 'success') line.classList.add('console-success');
        else if (type === 'progress') line.classList.add('console-progress');
        line.textContent = text;
        trainingConsole.appendChild(line);
        trainingConsole.scrollTop = trainingConsole.scrollHeight;
    }
}

/* ==========================================================================
   Contact Form Validation & Copy Email Functionality (Contact Page Only)
   ========================================================================== */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const copyEmailBtn = document.getElementById('btn-copy-email');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const message = document.getElementById('form-message').value;

            // Simple check
            if (!name || !email || !message) {
                formStatus.textContent = 'Please fill out all fields.';
                formStatus.className = 'form-status error';
                return;
            }

            // Simulate form submission
            formStatus.textContent = 'Transmitting message to Agent pipeline...';
            formStatus.className = 'form-status';

            setTimeout(() => {
                formStatus.textContent = 'Message sent successfully! Bhupender will get back to you shortly.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            }, 1500);
        });
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const emailAddress = 'bhupendersinghn7@gmail.com';
            
            navigator.clipboard.writeText(emailAddress).then(() => {
                const originalText = copyEmailBtn.innerHTML;
                copyEmailBtn.innerHTML = '<span>Email Copied!</span>';
                copyEmailBtn.classList.add('green-glow');
                
                setTimeout(() => {
                    copyEmailBtn.innerHTML = originalText;
                    copyEmailBtn.classList.remove('green-glow');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy email: ', err);
            });
        });
    }
}
