class ButtonPredictionGame {
    constructor() {
        this.score = 0;
        this.isGameActive = true;
        
        // Statistics tracking
        this.totalClicks = 0;
        this.greenClicks = 0;
        this.blueClicks = 0;
        this.correctPredictions = 0;
        this.pointsHistory = [];
        
        // Outcome tracking (which button actually lit up)
        this.greenOutcomes = 0;
        this.blueOutcomes = 0;
        
        // Timer tracking to prevent message conflicts
        this.messageResetTimer = null;
        this.lightingTimer = null;
        
        // DOM elements
        this.greenButton = document.getElementById('greenButton');
        this.blueButton = document.getElementById('blueButton');
        this.scoreValue = document.getElementById('scoreValue');
        this.statusMessage = document.getElementById('statusMessage');
        this.statusDiv = document.querySelector('.status');
        
        // Statistics DOM elements
        this.statisticsSection = document.getElementById('statisticsSection');
        this.totalClicksEl = document.getElementById('totalClicks');
        this.greenClicksEl = document.getElementById('greenClicks');
        this.blueClicksEl = document.getElementById('blueClicks');
        this.correctPredictionsEl = document.getElementById('correctPredictions');
        this.accuracyEl = document.getElementById('accuracy');
        this.avgPointsEl = document.getElementById('avgPoints');
        
        // Last result DOM elements
        this.lastResultSection = document.getElementById('lastResultSection');
        this.lastResultIndicator = document.getElementById('lastResultIndicator');
        
        // Outcome statistics DOM elements
        this.outcomeStatsSection = document.getElementById('outcomeStatsSection');
        this.greenOutcomesEl = document.getElementById('greenOutcomes');
        this.blueOutcomesEl = document.getElementById('blueOutcomes');
        this.greenPercentageEl = document.getElementById('greenPercentage');
        this.bluePercentageEl = document.getElementById('bluePercentage');
        
        // Bind event listeners
        this.greenButton.addEventListener('click', () => this.handleButtonClick('green'));
        this.blueButton.addEventListener('click', () => this.handleButtonClick('blue'));
        
        // Initialize last result display
        this.initializeLastResult();
    }
    
    handleButtonClick(playerChoice) {
        if (!this.isGameActive) return;
        
        // Reset any currently lit buttons immediately
        this.resetButtonLighting();
        
        // Disable buttons during processing
        this.disableButtons();
        this.updateStatus('Processing...');
        
        // Wait 0.2 seconds then reveal the result and light up button
        setTimeout(() => {
            this.playRound(playerChoice);
        }, 200);
    }
    
    playRound(playerChoice) {
        // Update click statistics
        this.totalClicks++;
        if (playerChoice === 'green') {
            this.greenClicks++;
        } else {
            this.blueClicks++;
        }
        
        // Generate random outcome (20% green, 80% blue)
        const randomValue = Math.random();
        const actualOutcome = randomValue < 0.2 ? 'green' : 'blue';
        
        // Track outcome statistics
        if (actualOutcome === 'green') {
            this.greenOutcomes++;
        } else {
            this.blueOutcomes++;
        }
        
        // Light up the winning button
        this.lightUpButton(actualOutcome);
        
        // Check if player was correct
        const isCorrect = playerChoice === actualOutcome;
        
        // Update score and statistics
        let pointChange = 0;
        if (isCorrect) {
            this.score += 1;
            this.correctPredictions++;
            pointChange = 1;
            this.updateStatus(`Correct! The ${actualOutcome} button lit up. +1 point!`);
            this.statusDiv.className = 'status correct';
        } else {
            this.score -= 1;
            pointChange = -1;
            this.updateStatus(`Wrong! The ${actualOutcome} button lit up. -1 point!`);
            this.statusDiv.className = 'status incorrect';
        }
        
        // Track points for average calculation
        this.pointsHistory.push(pointChange);
        
        // Update displays
        this.updateScore();
        this.updateOutcomeStatistics();
        this.updateStatistics();
        this.updateLastResult(actualOutcome, isCorrect);
        
        // Light up the winning button and enable buttons immediately
        this.lightUpButton(actualOutcome);
        this.enableButtons();
        
        // Clear any existing message reset timer
        if (this.messageResetTimer) {
            clearTimeout(this.messageResetTimer);
        }
        
        // Reset status message after 1.5 seconds to allow reading
        this.messageResetTimer = setTimeout(() => {
            this.resetStatusMessage();
        }, 1500);
    }
    
    lightUpButton(color) {
        const button = color === 'green' ? this.greenButton : this.blueButton;
        button.classList.add('lit');
        
        // Clear any existing lighting timer
        if (this.lightingTimer) {
            clearTimeout(this.lightingTimer);
        }
        
        // Remove the lit class after 0.7 seconds
        this.lightingTimer = setTimeout(() => {
            button.classList.remove('lit');
        }, 700);
    }
    
    resetButtonLighting() {
        // Remove lit class from both buttons immediately
        this.greenButton.classList.remove('lit');
        this.blueButton.classList.remove('lit');
        
        // Clear any existing lighting timer
        if (this.lightingTimer) {
            clearTimeout(this.lightingTimer);
            this.lightingTimer = null;
        }
    }
    
    disableButtons() {
        this.greenButton.disabled = true;
        this.blueButton.disabled = true;
        this.isGameActive = false;
    }
    
    enableButtons() {
        this.greenButton.disabled = false;
        this.blueButton.disabled = false;
        this.isGameActive = true;
    }
    
    updateScore() {
        this.scoreValue.textContent = this.score;
        
        // Color code the score
        if (this.score > 0) {
            this.scoreValue.style.color = '#28a745';
        } else if (this.score < 0) {
            this.scoreValue.style.color = '#dc3545';
        } else {
            this.scoreValue.style.color = '#007bff';
        }
    }
    
    updateStatus(message) {
        this.statusMessage.textContent = message;
    }
    
    updateOutcomeStatistics() {
        // Always update the values
        this.greenOutcomesEl.textContent = this.greenOutcomes;
        this.blueOutcomesEl.textContent = this.blueOutcomes;
        
        // Calculate and display percentages
        if (this.totalClicks > 0) {
            const greenPercentage = ((this.greenOutcomes / this.totalClicks) * 100).toFixed(1);
            const bluePercentage = ((this.blueOutcomes / this.totalClicks) * 100).toFixed(1);
            
            this.greenPercentageEl.textContent = `(${greenPercentage}%)`;
            this.bluePercentageEl.textContent = `(${bluePercentage}%)`;
        }
        
        // Unblur outcome statistics after 50 clicks
        if (this.totalClicks >= 50) {
            this.outcomeStatsSection.classList.add('revealed');
        }
    }
    
    updateStatistics() {
        // Always update the values
        this.totalClicksEl.textContent = this.totalClicks;
        this.greenClicksEl.textContent = this.greenClicks;
        this.blueClicksEl.textContent = this.blueClicks;
        this.correctPredictionsEl.textContent = this.correctPredictions;
        
        // Calculate and display accuracy and average points
        if (this.totalClicks > 0) {
            const accuracy = ((this.correctPredictions / this.totalClicks) * 100).toFixed(1);
            this.accuracyEl.textContent = accuracy + '%';
            
            const totalPoints = this.pointsHistory.reduce((sum, points) => sum + points, 0);
            const avgPoints = (totalPoints / this.totalClicks).toFixed(2);
            this.avgPointsEl.textContent = avgPoints;
        }
        
        // Unblur main statistics after 100 clicks
        if (this.totalClicks >= 100) {
            this.statisticsSection.classList.add('revealed');
        }
    }
    
    updateLastResult(outcome, wasCorrect) {
        // Update the indicator with actual result
        this.lastResultIndicator.textContent = outcome.charAt(0).toUpperCase() + outcome.slice(1);
        this.lastResultIndicator.className = outcome; // 'green' or 'blue'
    }
    
    initializeLastResult() {
        // Show the last result section from the start with "None"
        this.lastResultSection.style.display = 'block';
        this.lastResultIndicator.textContent = 'None';
        this.lastResultIndicator.className = 'none'; // grey styling
    }
    
    resetForNextRound() {
        this.enableButtons();
        this.updateStatus('Click a button to predict!');
        this.statusDiv.className = 'status';
    }
    
    resetStatusMessage() {
        // Clear the timer reference
        this.messageResetTimer = null;
        
        // Only reset status message if buttons are already enabled
        // This prevents overwriting the message if user is actively playing
        if (!this.greenButton.disabled && !this.blueButton.disabled) {
            this.updateStatus('Click a button to predict!');
            this.statusDiv.className = 'status';
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ButtonPredictionGame();
});