// Game Variables
let canvas, ctx;

// Game State
let gameState = 'menu'; // menu, playing, paused, gameOver
let gameSpeed = 3; // Reduced from 5 to 3 for slower gameplay
let score = 0;
let distance = 0;
let lives = 3;
let highScore = localStorage.getItem('templeRunnerHighScore') || 0;

// Player
let player;

// Game Objects
let obstacles = [];
let coins = [];
let backgrounds = [];

// Lane positions
let lanes = [];

// Initialize game
function init() {
    // Get canvas and context
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;
    
    // Initialize player
    player = {
        x: canvas.width / 2,
        y: canvas.height - 100,
        width: 40,
        height: 60,
        lane: 1, // 0: left, 1: center, 2: right
        isJumping: false,
        isSliding: false,
        jumpVelocity: 0,
        jumpHeight: 0,
        slideTimer: 0
    };
    
    // Initialize lanes
    lanes = [
        canvas.width / 2 - 80, // Left lane
        canvas.width / 2,      // Center lane
        canvas.width / 2 + 80  // Right lane
    ];
    
    // Initialize backgrounds
    initBackgrounds();
    
    // Load high score
    document.getElementById('high-score').textContent = highScore;
    
    // Event listeners
    setupEventListeners();
    
    // Start game loop
    gameLoop();
}

// Initialize backgrounds for parallax effect
function initBackgrounds() {
    backgrounds = [
        { x: 0, y: 0, width: canvas.width, height: canvas.height, speed: 1, color: '#87CEEB' },
        { x: 0, y: 0, width: canvas.width, height: canvas.height, speed: 2, color: '#98FB98' },
        { x: 0, y: 0, width: canvas.width, height: canvas.height, speed: 3, color: '#F0E68C' }
    ];
}

// Setup event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Menu buttons
    document.getElementById('start-btn').addEventListener('click', () => {
        console.log('Start button clicked');
        startGame();
    });
    document.getElementById('instructions-btn').addEventListener('click', showInstructions);
    document.getElementById('settings-btn').addEventListener('click', showSettings);
    
    // Game over buttons
    document.getElementById('restart-btn').addEventListener('click', startGame);
    document.getElementById('main-menu-btn').addEventListener('click', showMainMenu);
    
    // Instructions buttons
    document.getElementById('back-to-menu-btn').addEventListener('click', showMainMenu);
    
    // Pause buttons
    document.getElementById('resume-btn').addEventListener('click', resumeGame);
    document.getElementById('pause-main-menu-btn').addEventListener('click', showMainMenu);
    
    // Control buttons
    document.getElementById('left-btn').addEventListener('click', () => {
        console.log('Left button clicked');
        movePlayer('left');
    });
    document.getElementById('right-btn').addEventListener('click', () => {
        console.log('Right button clicked');
        movePlayer('right');
    });
    document.getElementById('jump-btn').addEventListener('click', () => {
        console.log('Jump button clicked');
        movePlayer('jump');
    });
    document.getElementById('slide-btn').addEventListener('click', () => {
        console.log('Slide button clicked');
        movePlayer('slide');
    });
    
    // Keyboard controls
    document.addEventListener('keydown', handleKeyPress);
    
    // Touch controls for mobile
    setupTouchControls();
    
    console.log('Event listeners set up successfully!');
}

// Setup touch controls
function setupTouchControls() {
    let touchStartX = 0;
    let touchStartY = 0;
    
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
    });
    
    canvas.addEventListener('touchend', (e) => {
        e.preventDefault();
        const touch = e.changedTouches[0];
        const deltaX = touch.clientX - touchStartX;
        const deltaY = touch.clientY - touchStartY;
        
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX > 50) {
                movePlayer('right');
            } else if (deltaX < -50) {
                movePlayer('left');
            }
        } else {
            if (deltaY > 50) {
                movePlayer('slide');
            } else if (deltaY < -50) {
                movePlayer('jump');
            }
        }
    });
}

// Handle keyboard input
function handleKeyPress(e) {
    if (gameState !== 'playing') return;
    
    switch(e.key) {
        case 'ArrowLeft':
        case 'a':
        case 'A':
            movePlayer('left');
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            movePlayer('right');
            break;
        case 'ArrowUp':
        case 'w':
        case 'W':
        case ' ':
            movePlayer('jump');
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            movePlayer('slide');
            break;
        case 'Escape':
            pauseGame();
            break;
    }
}

// Player movement
function movePlayer(direction) {
    if (gameState !== 'playing') return;
    
    switch(direction) {
        case 'left':
            if (player.lane > 0) {
                player.lane--;
                player.x = lanes[player.lane];
            }
            break;
        case 'right':
            if (player.lane < 2) {
                player.lane++;
                player.x = lanes[player.lane];
            }
            break;
        case 'jump':
            if (!player.isJumping) {
                player.isJumping = true;
                player.jumpVelocity = -12; // Reduced from -15 to -12 for slower jump
                player.jumpHeight = 0;
            }
            break;
        case 'slide':
            if (!player.isSliding && !player.isJumping) {
                player.isSliding = true;
                player.slideTimer = 30;
                player.height = 30;
            }
            break;
    }
}

// Start game
function startGame() {
    console.log('Starting game...');
    gameState = 'playing';
    score = 0;
    distance = 0;
    lives = 3;
    gameSpeed = 3; // Reduced from 5 to 3 for slower gameplay
    
    // Reset player
    player.x = lanes[1];
    player.y = canvas.height - 100;
    player.lane = 1;
    player.isJumping = false;
    player.isSliding = false;
    player.jumpVelocity = 0;
    player.jumpHeight = 0;
    player.slideTimer = 0;
    player.height = 60;
    
    // Clear game objects
    obstacles = [];
    coins = [];
    
    // Update UI
    updateUI();
    hideAllScreens();
    console.log('Game started!');
}

// Pause game
function pauseGame() {
    if (gameState === 'playing') {
        gameState = 'paused';
        showScreen('pause-screen');
    }
}

// Resume game
function resumeGame() {
    gameState = 'playing';
    hideAllScreens();
}

// Game over
function gameOver() {
    gameState = 'gameOver';
    
    // Update high score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('templeRunnerHighScore', highScore);
    }
    
    // Update final stats
    document.getElementById('final-score').textContent = score;
    document.getElementById('final-distance').textContent = distance + 'm';
    document.getElementById('final-coins').textContent = Math.floor(score / 10);
    
    showScreen('game-over-screen');
}

// Show main menu
function showMainMenu() {
    gameState = 'menu';
    hideAllScreens();
    showScreen('start-screen');
}

// Show instructions
function showInstructions() {
    hideAllScreens();
    showScreen('instructions-screen');
}

// Show settings (placeholder)
function showSettings() {
    alert('Settings feature coming soon!');
}

// Show screen
function showScreen(screenId) {
    hideAllScreens();
    document.getElementById(screenId).style.display = 'flex';
}

// Hide all screens
function hideAllScreens() {
    const screens = ['start-screen', 'game-over-screen', 'instructions-screen', 'pause-screen'];
    screens.forEach(screenId => {
        document.getElementById(screenId).style.display = 'none';
    });
}

// Update UI
function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('distance').textContent = distance + 'm';
    document.getElementById('lives').textContent = lives;
}

// Update player
function updatePlayer() {
    // Update jumping
    if (player.isJumping) {
        player.jumpVelocity += 0.6; // Reduced gravity from 0.8 to 0.6 for slower fall
        player.jumpHeight += player.jumpVelocity;
        
        if (player.jumpHeight >= 0) {
            player.isJumping = false;
            player.jumpVelocity = 0;
            player.jumpHeight = 0;
        }
    }
    
    // Update sliding
    if (player.isSliding) {
        player.slideTimer--;
        if (player.slideTimer <= 0) {
            player.isSliding = false;
            player.height = 60;
        }
    }
    
    // Update player position
    player.y = canvas.height - 100 + player.jumpHeight;
}

// Generate obstacles
function generateObstacles() {
    if (Math.random() < 0.01) { // Reduced from 0.02 to 0.01 (1% chance per frame) for fewer obstacles
        const lane = Math.floor(Math.random() * 3);
        const type = Math.random() < 0.7 ? 'rock' : 'tree';
        
        obstacles.push({
            x: lanes[lane],
            y: -50,
            width: type === 'rock' ? 30 : 40,
            height: type === 'rock' ? 30 : 80,
            type: type,
            lane: lane
        });
    }
}

// Generate coins
function generateCoins() {
    if (Math.random() < 0.015) { // Reduced from 0.03 to 0.015 (1.5% chance per frame) for fewer coins
        const lane = Math.floor(Math.random() * 3);
        
        coins.push({
            x: lanes[lane],
            y: -30,
            width: 20,
            height: 20,
            lane: lane
        });
    }
}

// Update obstacles
function updateObstacles() {
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const obstacle = obstacles[i];
        obstacle.y += gameSpeed;
        
        // Remove obstacles that are off screen
        if (obstacle.y > canvas.height) {
            obstacles.splice(i, 1);
        }
    }
}

// Update coins
function updateCoins() {
    for (let i = coins.length - 1; i >= 0; i--) {
        const coin = coins[i];
        coin.y += gameSpeed;
        
        // Remove coins that are off screen
        if (coin.y > canvas.height) {
            coins.splice(i, 1);
        }
    }
}

// Check collisions
function checkCollisions() {
    // Check obstacle collisions
    obstacles.forEach(obstacle => {
        if (player.lane === obstacle.lane &&
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y) {
            
            // Collision detected
            lives--;
            updateUI();
            
            // Remove the obstacle
            const index = obstacles.indexOf(obstacle);
            if (index > -1) {
                obstacles.splice(index, 1);
            }
            
            if (lives <= 0) {
                gameOver();
            }
        }
    });
    
    // Check coin collisions
    coins.forEach((coin, index) => {
        if (player.lane === coin.lane &&
            player.x < coin.x + coin.width &&
            player.x + player.width > coin.x &&
            player.y < coin.y + coin.height &&
            player.y + player.height > coin.y) {
            
            // Collect coin
            score += 10;
            coins.splice(index, 1);
            updateUI();
        }
    });
}

// Draw player
function drawPlayer() {
    // Player shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(player.x - player.width/2 + 2, player.y + player.height + 5, player.width, 10);
    
    // Player body with neon gradient
    const gradient = ctx.createLinearGradient(player.x - player.width/2, player.y, player.x + player.width/2, player.y + player.height);
    gradient.addColorStop(0, '#00ffff');
    gradient.addColorStop(0.5, '#0080ff');
    gradient.addColorStop(1, '#00ffff');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(player.x - player.width/2, player.y, player.width, player.height);
    
    // Player neon outline
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(player.x - player.width/2, player.y, player.width, player.height);
    
    // Player details
    ctx.fillStyle = '#000';
    ctx.fillRect(player.x - player.width/2 + 5, player.y + 5, player.width - 10, 10);
    
    // Draw eyes with neon glow effect
    ctx.shadowColor = '#00ffff';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#fff';
    ctx.fillRect(player.x - 8, player.y + 15, 6, 6);
    ctx.fillRect(player.x + 2, player.y + 15, 6, 6);
    ctx.shadowBlur = 0;
    
    // Pupils
    ctx.fillStyle = '#000';
    ctx.fillRect(player.x - 6, player.y + 17, 2, 2);
    ctx.fillRect(player.x + 4, player.y + 17, 2, 2);
    
    // Running animation effect with neon glow
    if (gameState === 'playing') {
        const time = Date.now() * 0.01;
        const bounce = Math.sin(time) * 2;
        ctx.shadowColor = '#00ffff';
        ctx.shadowBlur = 10;
        ctx.fillStyle = 'rgba(0, 255, 255, 0.2)';
        ctx.fillRect(player.x - player.width/2 - 5, player.y + bounce, player.width + 10, player.height);
        ctx.shadowBlur = 0;
    }
}

// Draw obstacles
function drawObstacles() {
    obstacles.forEach(obstacle => {
        if (obstacle.type === 'rock') {
            // Rock shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(obstacle.x - obstacle.width/2 + 2, obstacle.y + obstacle.height + 2, obstacle.width, 8);
            
            // Rock body with neon gradient
            const gradient = ctx.createLinearGradient(obstacle.x - obstacle.width/2, obstacle.y, obstacle.x + obstacle.width/2, obstacle.y + obstacle.height);
            gradient.addColorStop(0, '#ff00ff');
            gradient.addColorStop(0.5, '#ff80ff');
            gradient.addColorStop(1, '#ff00ff');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(obstacle.x - obstacle.width/2, obstacle.y, obstacle.width, obstacle.height);
            
            // Rock neon outline
            ctx.strokeStyle = '#ff00ff';
            ctx.lineWidth = 2;
            ctx.strokeRect(obstacle.x - obstacle.width/2, obstacle.y, obstacle.width, obstacle.height);
            
            // Rock texture with neon glow
            ctx.shadowColor = '#ff00ff';
            ctx.shadowBlur = 5;
            ctx.fillStyle = 'rgba(255, 0, 255, 0.3)';
            for (let i = 0; i < 3; i++) {
                ctx.fillRect(obstacle.x - obstacle.width/2 + i * 8, obstacle.y + i * 5, 4, 4);
            }
            ctx.shadowBlur = 0;
        } else {
            // Tree shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(obstacle.x - obstacle.width/2 + 2, obstacle.y + obstacle.height + 2, obstacle.width, 8);
            
            // Tree trunk
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(obstacle.x - 5, obstacle.y + obstacle.height - 20, 10, 20);
            
            // Tree leaves with neon gradient
            const gradient = ctx.createRadialGradient(obstacle.x, obstacle.y + 20, 0, obstacle.x, obstacle.y + 20, obstacle.width);
            gradient.addColorStop(0, '#00ff00');
            gradient.addColorStop(0.7, '#80ff80');
            gradient.addColorStop(1, '#00ff00');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(obstacle.x - obstacle.width/2, obstacle.y, obstacle.width, obstacle.height - 20);
            
            // Tree neon outline
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 2;
            ctx.strokeRect(obstacle.x - obstacle.width/2, obstacle.y, obstacle.width, obstacle.height - 20);
            
            // Tree glow effect
            ctx.shadowColor = '#00ff00';
            ctx.shadowBlur = 8;
            ctx.fillStyle = 'rgba(0, 255, 0, 0.2)';
            ctx.fillRect(obstacle.x - obstacle.width/2, obstacle.y, obstacle.width, obstacle.height - 20);
            ctx.shadowBlur = 0;
        }
    });
}

// Draw coins
function drawCoins() {
    coins.forEach(coin => {
        // Coin glow effect
        ctx.shadowColor = '#ffff00';
        ctx.shadowBlur = 10;
        
        // Outer coin
        ctx.fillStyle = '#ffff00';
        ctx.beginPath();
        ctx.arc(coin.x, coin.y + coin.height/2, coin.width/2, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner coin
        ctx.fillStyle = '#ffaa00';
        ctx.beginPath();
        ctx.arc(coin.x, coin.y + coin.height/2, coin.width/3, 0, Math.PI * 2);
        ctx.fill();
        
        // Coin center
        ctx.fillStyle = '#ff8000';
        ctx.beginPath();
        ctx.arc(coin.x, coin.y + coin.height/2, coin.width/6, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0;
    });
}

// Draw background
function drawBackground() {
    // Draw dark sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#000428');
    gradient.addColorStop(0.3, '#004e92');
    gradient.addColorStop(0.7, '#000428');
    gradient.addColorStop(1, '#000000');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw ground with neon effect
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
    
    // Draw neon lane markers
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 3;
    ctx.setLineDash([15, 15]);
    ctx.shadowColor = '#00ffff';
    ctx.shadowBlur = 5;
    
    lanes.forEach(lane => {
        ctx.beginPath();
        ctx.moveTo(lane, canvas.height - 20);
        ctx.lineTo(lane, canvas.height);
        ctx.stroke();
    });
    
    ctx.shadowBlur = 0;
    ctx.setLineDash([]);
    
    // Add some stars in the background
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 50; i++) {
        const x = (i * 37) % canvas.width;
        const y = (i * 73) % (canvas.height - 100);
        const size = Math.sin(Date.now() * 0.001 + i) * 0.5 + 1;
        ctx.fillRect(x, y, size, size);
    }
}

// Main game loop
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Always draw background
    drawBackground();
    
    if (gameState === 'playing') {
        // Update game
        updatePlayer();
        generateObstacles();
        generateCoins();
        updateObstacles();
        updateCoins();
        checkCollisions();
        
        // Update score and distance
        score += 1;
        distance = Math.floor(score / 10);
        
        // Increase game speed over time (slower progression)
        if (score % 1500 === 0) { // Increased from 1000 to 1500 for slower speed increase
            gameSpeed += 0.3; // Reduced from 0.5 to 0.3 for gentler speed increase
        }
        
        // Update UI
        updateUI();
        
        // Draw game objects
        drawObstacles();
        drawCoins();
        drawPlayer();
    } else if (gameState === 'menu') {
        // Draw a simple menu background or player preview
        drawPlayer();
    }
    
    // Continue game loop
    requestAnimationFrame(gameLoop);
}

// Initialize game when page loads
window.addEventListener('load', () => {
    try {
        init();
        console.log('Game initialized successfully!');
    } catch (error) {
        console.error('Error initializing game:', error);
    }
});
