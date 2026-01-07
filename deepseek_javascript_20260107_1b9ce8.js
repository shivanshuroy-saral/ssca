// DOM Elements
let selectedObservationCard = null;
let selectedOptionCard = null;

// Initialize Game
function initGame() {
    updateStats();
    renderObservations();
    updateProgress();
    
    // Set up event listeners
    document.getElementById('scanBtn').addEventListener('click', rescanCommunity);
    document.getElementById('analyzeBtn').addEventListener('click', deepAnalysis);
    document.getElementById('executeBtn').addEventListener('click', executeDecision);
    document.getElementById('consultBtn').addEventListener('click', consultCommunity);
    document.getElementById('restartBtn').addEventListener('click', restartGame);
}

// Update all statistics displays
function updateStats() {
    document.getElementById('impactScore').textContent = gameData.impactScore;
    document.getElementById('resources').textContent = `$${gameData.resources.toLocaleString()}`;
    document.getElementById('communityTrust').textContent = `${gameData.communityTrust}%`;
    document.getElementById('timeRemaining').textContent = `${gameData.timeRemaining} months`;
    
    // Update colors based on values
    const impactEl = document.getElementById('impactScore');
    impactEl.className = 'stat-value ';
    if (gameData.impactScore > 500) impactEl.classList.add('positive');
    else if (gameData.impactScore > 200) impactEl.classList.add('warning');
    else impactEl.classList.add('danger');
    
    const trustEl = document.getElementById('communityTrust');
    trustEl.className = 'stat-value ';
    if (gameData.communityTrust > 70) trustEl.classList.add('positive');
    else if (gameData.communityTrust > 40) trustEl.classList.add('warning');
    else trustEl.classList.add('danger');
}

// Render observation cards
function renderObservations() {
    const container = document.getElementById('observationsContainer');
    container.innerHTML = '';
    
    gameData.observations.forEach(obs => {
        const card = document.createElement('div');
        card.className = `observation-card ${obs.category}`;
        card.innerHTML = `
            <div class="obs-icon">
                <i class="${obs.icon}"></i>
            </div>
            <div class="obs-title">${obs.title}</div>
            <div class="obs-description">${obs.description}</div>
            <div class="obs-stats">
                <div class="obs-stat">Affected: <strong>${