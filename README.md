# Button Prediction Game 🎯

A behavioral psychology experiment disguised as a simple web game. Test your ability to predict patterns and see if you can outsmart the odds!

## 🎮 What is this?

The Button Prediction Game is a simple yet fascinating experiment in human behavioral patterns. Players must predict which of two buttons (Green or Blue) will light up next. But here's the twist: the buttons don't light up randomly!

- **Green button**: Lights up 20% of the time
- **Blue button**: Lights up 80% of the time

Will you adapt to this pattern, or will you continue trying to "outsmart" the system?

## 🚀 How to Start the Server

### Prerequisites
- Python 3.x installed on your system

### Quick Start
1. **Open a terminal/command prompt**
2. **Navigate to the project directory**:
   ```bash
   cd "<PathToRepo>\ButtonStupidityTest"
   ```
3. **Start the HTTP server**:
   ```bash
   python -m http.server 8000
   ```
4. **Open your browser** and go to:
   ```
   http://localhost:8000
   ```

### Alternative Port
If port 8000 is busy, use a different port:
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000`

## 🎯 How to Play

1. **Make your prediction**: Click either the Green or Blue button
2. **Wait for the result**: After 0.1 seconds, one button will light up
3. **See your score**: 
   - Correct prediction = +1 point
   - Wrong prediction = -1 point
4. **Keep playing**: The game continues indefinitely

## 📊 Statistics & Features

### Real-time Feedback
- **Last Result**: Always visible indicator showing which button lit up last
- **Current Score**: Live score tracking with color coding
- **Status Messages**: Clear feedback for each prediction

### Progressive Statistics
- **After 50 clicks**: Button outcome statistics become visible
  - Shows how often each button actually lit up
  - Displays percentages to reveal the 20/80 distribution
- **After 100 clicks**: Full statistics panel appears
  - Total clicks per color
  - Accuracy percentage
  - Average points per click

### Mobile Optimized
- Responsive design that works great on phones
- Optimized button sizes for touch interaction
- Compact layout that fits mobile screens

## 🧠 The Psychology

This game explores several fascinating aspects of human behavior:

1. **Pattern Recognition**: Do you notice the 20/80 distribution?
2. **Adaptation**: Once you notice, do you change your strategy?
3. **Overconfidence**: Do you try to predict the "random" 20% green occurrences?
4. **Gambler's Fallacy**: Do you think patterns in short sequences matter?

The optimal strategy is simple: **always choose blue** (80% win rate). But most humans struggle with this optimal strategy, making the game a fun experiment in behavioral economics and decision-making.

## 🛠 Technical Details

### Files Structure
- `index.html` - Main game interface
- `style.css` - Responsive styling and animations
- `script.js` - Game logic and statistics tracking
- `README.md` - This documentation

### Key Features
- **Progressive disclosure**: Statistics appear as you play more
- **Blur effects**: Statistics are initially blurred to build anticipation
- **Smooth animations**: Button lighting effects and transitions
- **Timer management**: Proper handling of rapid clicking scenarios
- **Mobile responsive**: Works perfectly on all screen sizes

### Browser Compatibility
Works in all modern browsers including:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Customization

Want to modify the game? Here are some ideas:

- **Change probabilities**: Modify the `randomValue < 0.2` condition in `script.js`
- **Adjust timing**: Change the delay values in the setTimeout functions
- **Modify thresholds**: Change when statistics appear (currently 50 and 100 clicks)
- **Styling**: Update colors, animations, and layout in `style.css`

## 📈 Results Analysis

After playing, consider these questions:
- What was your final accuracy percentage?
- Did you notice the 20/80 pattern?
- When did you notice it?
- Did you change your strategy after noticing?
- What was your average points per click?

## 🔬 Use Cases

Perfect for:
- **Psychology experiments** and research
- **Behavioral economics** demonstrations
- **Decision-making** workshops
- **Probability and statistics** education
- **UI/UX testing** for rapid interaction patterns

---

**Have fun playing and discovering your own behavioral patterns!** 🎯

*Remember: The optimal strategy is always choosing the option with higher probability, but the human brain loves to find patterns where none exist...*
