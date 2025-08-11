# 🎮 Temple Runner - Cyberpunk Endless Adventure

A modern, neon-themed endless runner game built with HTML5 Canvas, CSS3, and JavaScript. Experience the thrill of running through a cyberpunk world with stunning visual effects and smooth gameplay.

![Temple Runner Game](https://img.shields.io/badge/Game-Temple%20Runner-blue?style=for-the-badge&logo=game-controller)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### 🎨 **Visual Design**
- **Cyberpunk Neon Theme**: Dark background with vibrant neon colors
- **Animated Effects**: Glowing elements, particle effects, and smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, minimalist interface with glass-morphism effects

### 🎯 **Gameplay Features**
- **Endless Runner**: Infinite gameplay with increasing difficulty
- **Multiple Obstacles**: Rocks and trees with different collision patterns
- **Coin Collection**: Collect glowing coins to increase your score
- **Life System**: 3 lives with visual feedback
- **Progressive Difficulty**: Speed increases gradually as you progress
- **High Score System**: Local storage saves your best performance

### 🎮 **Controls**
- **Keyboard Controls**: Arrow keys, WASD, or Spacebar
- **Touch Controls**: Swipe gestures for mobile devices
- **On-screen Buttons**: Clickable control buttons for easy access
- **Pause Function**: ESC key or pause button

### 📱 **Cross-Platform Support**
- **Desktop**: Full keyboard and mouse support
- **Mobile**: Touch-optimized controls and responsive design
- **Tablet**: Optimized for medium screen sizes

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required!

### Installation
1. **Download the files**:
   ```bash
   git clone [repository-url]
   cd text-massage
   ```

2. **Open the game**:
   - Double-click `index.html` to open in your browser
   - Or drag `index.html` into your browser window
   - Or use a local server for the best experience

3. **Start playing**:
   - Click "Start Game" to begin
   - Use arrow keys or on-screen buttons to control
   - Avoid obstacles and collect coins!

## 🎯 How to Play

### **Objective**
Run as far as possible while avoiding obstacles and collecting coins to achieve the highest score!

### **Controls**

#### **Desktop Controls**
- **Move Left**: `←` Arrow Key or `A`
- **Move Right**: `→` Arrow Key or `D`
- **Jump**: `↑` Arrow Key, `W`, or `Spacebar`
- **Slide**: `↓` Arrow Key or `S`
- **Pause**: `ESC`

#### **Mobile Controls**
- **Swipe Left/Right**: Move between lanes
- **Swipe Up**: Jump
- **Swipe Down**: Slide
- **On-screen Buttons**: Tap the control buttons

### **Game Elements**

#### **Player Character**
- **Neon Cyan Runner**: Glowing character with animated effects
- **Movement**: Three-lane system (left, center, right)
- **Actions**: Jump over obstacles, slide under barriers

#### **Obstacles**
- **Rocks** (Magenta): Low obstacles that can be jumped over
- **Trees** (Green): Tall obstacles that require sliding under

#### **Collectibles**
- **Coins** (Yellow): Glowing coins that increase your score by 10 points
- **Visual Effects**: Sparkling animation and glow effects

#### **Scoring System**
- **Base Score**: +1 point per frame (increases with distance)
- **Coin Bonus**: +10 points per coin collected
- **Distance**: Tracked in meters
- **High Score**: Automatically saved to local storage

## 🎨 Visual Features

### **Neon Aesthetic**
- **Color Palette**: Cyan (#00ffff), Magenta (#ff00ff), Green (#00ff00), Yellow (#ffff00)
- **Glow Effects**: All game elements feature neon glow and shadow effects
- **Gradient Backgrounds**: Dynamic sky gradients with animated stars
- **Particle Effects**: Twinkling stars and animated elements

### **Animations**
- **Player Animation**: Bouncing effect while running
- **Obstacle Effects**: Glowing outlines and texture details
- **Coin Animation**: Multi-layered coins with glow effects
- **UI Animations**: Smooth transitions and hover effects

### **Responsive Design**
- **Adaptive Layout**: Automatically adjusts to screen size
- **Touch Optimization**: Large, easy-to-tap buttons on mobile
- **Performance**: Optimized for smooth 60fps gameplay

## 🛠️ Technical Details

### **Technologies Used**
- **HTML5 Canvas**: For game rendering and graphics
- **CSS3**: Modern styling with animations and effects
- **Vanilla JavaScript**: Game logic and mechanics
- **Local Storage**: High score persistence

### **Game Architecture**
```
📁 text-massage/
├── 📄 index.html          # Main HTML structure
├── 📄 style.css           # Styling and animations
├── 📄 script.js           # Game logic and mechanics
└── 📄 README.md           # This documentation
```

### **Key Functions**
- **Game Loop**: `requestAnimationFrame` for smooth 60fps
- **Collision Detection**: Precise hitbox calculations
- **Object Generation**: Procedural obstacle and coin spawning
- **State Management**: Menu, playing, paused, and game over states

### **Performance Optimizations**
- **Efficient Rendering**: Only redraw necessary elements
- **Object Pooling**: Reuse game objects to reduce memory usage
- **Canvas Optimization**: Proper clearing and drawing techniques
- **Mobile Optimization**: Touch event handling and responsive design

## 🎮 Game Modes & Features

### **Main Menu**
- **Start Game**: Begin a new adventure
- **Instructions**: Learn how to play
- **High Score Display**: See your best performance
- **Settings**: Future feature for customization

### **Gameplay**
- **Real-time Scoring**: Watch your score increase as you run
- **Distance Tracking**: See how far you've traveled
- **Life Counter**: Visual display of remaining lives
- **Pause Function**: Take a break anytime

### **Game Over Screen**
- **Final Statistics**: Score, distance, and coins collected
- **High Score Update**: Automatic saving of new records
- **Restart Option**: Quick restart for another run
- **Main Menu**: Return to the main menu

## 🔧 Customization

### **Easy Modifications**
The game is designed to be easily customizable:

#### **Change Colors**
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-neon: #00ffff;
    --secondary-neon: #ff00ff;
    --accent-neon: #00ff00;
    --highlight-neon: #ffff00;
}
```

#### **Adjust Game Speed**
Modify the speed values in `script.js`:
```javascript
let gameSpeed = 3; // Base speed
// Speed increase every 1500 points
if (score % 1500 === 0) {
    gameSpeed += 0.3;
}
```

#### **Add New Obstacles**
Extend the obstacle generation in `script.js`:
```javascript
function generateObstacles() {
    // Add your custom obstacle types here
}
```

## 🐛 Troubleshooting

### **Common Issues**

#### **Game Won't Start**
- Ensure all files are in the same directory
- Check browser console for JavaScript errors
- Try refreshing the page

#### **Controls Not Working**
- Check if the game is in "playing" state
- Verify keyboard input is not blocked by other applications
- On mobile, ensure touch events are enabled

#### **Performance Issues**
- Close other browser tabs to free up memory
- Update your browser to the latest version
- Try a different browser if issues persist

#### **Visual Glitches**
- Clear browser cache and cookies
- Disable browser extensions that might interfere
- Check if hardware acceleration is enabled

### **Browser Compatibility**
- **Chrome**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Internet Explorer**: Not supported

## 🚀 Future Enhancements

### **Planned Features**
- **Power-ups**: Speed boost, shield, magnet for coins
- **Multiple Characters**: Unlockable runners with different abilities
- **Level System**: Different environments and themes
- **Sound Effects**: Background music and sound effects
- **Multiplayer**: Online leaderboards and competitions
- **Achievements**: Unlockable achievements and badges

### **Technical Improvements**
- **WebGL Rendering**: Enhanced graphics performance
- **Progressive Web App**: Install as a mobile app
- **Cloud Save**: Cross-device progress synchronization
- **Analytics**: Gameplay statistics and insights

## 📊 Performance Metrics

### **Target Performance**
- **Frame Rate**: 60 FPS on modern devices
- **Load Time**: < 2 seconds
- **Memory Usage**: < 50MB
- **Battery Impact**: Minimal on mobile devices

### **Device Requirements**
- **Desktop**: Any modern computer with a web browser
- **Mobile**: iOS 12+ or Android 8+
- **Tablet**: iPadOS 12+ or Android 8+

## 🤝 Contributing

### **How to Contribute**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### **Development Setup**
1. Clone the repository
2. Open `index.html` in your browser
3. Use browser developer tools for debugging
4. Test on multiple devices and browsers

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Font Awesome**: Icons used throughout the game
- **Google Fonts**: Typography (Orbitron, Roboto)
- **HTML5 Canvas API**: Game rendering technology
- **CSS3 Animations**: Visual effects and transitions

## 📞 Support

### **Getting Help**
- **Issues**: Report bugs on the GitHub repository
- **Questions**: Open a discussion for general questions
- **Feature Requests**: Submit enhancement proposals

### **Community**
- **Discord**: Join our gaming community
- **Reddit**: Share your high scores and strategies
- **Twitter**: Follow for updates and announcements

---

## 🎯 Quick Reference

### **Controls Summary**
| Action | Desktop | Mobile |
|--------|---------|--------|
| Move Left | ← / A | Swipe Left |
| Move Right | → / D | Swipe Right |
| Jump | ↑ / W / Space | Swipe Up |
| Slide | ↓ / S | Swipe Down |
| Pause | ESC | Pause Button |

### **Scoring System**
- **Base Score**: +1 per frame
- **Coin Bonus**: +10 per coin
- **Distance**: 1 meter per 10 points
- **High Score**: Automatically saved

### **Game Tips**
- **Stay in the center lane** for maximum reaction time
- **Jump early** for tall obstacles
- **Slide quickly** for low obstacles
- **Collect coins** to boost your score
- **Practice regularly** to improve your reflexes

---

**🎮 Ready to run? Open `index.html` and start your cyberpunk adventure!**

*May the neon lights guide your path to victory!* ✨
