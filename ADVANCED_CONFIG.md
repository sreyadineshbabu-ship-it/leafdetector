# Advanced Configuration

This file contains advanced customization options for power users.

## Webcam Settings

### Change Webcam Size

In `app.js`, line ~27:
```javascript
// Current: 300x300 pixels
webcam = new tmImage.Webcam(300, 300, flip);

// Examples:
webcam = new tmImage.Webcam(200, 200, flip);  // Smaller, faster
webcam = new tmImage.Webcam(400, 400, flip);  // Larger, more detail
webcam = new tmImage.Webcam(500, 500, flip);  // Full detail, slower
```

Also update `style.css`:
```css
.webcam-box {
    max-width: 400px;  /* Change this to match */
}
```

### Flip Webcam

In `app.js`, line ~26:
```javascript
// Current: true (flipped)
const flip = true;

// Change to:
const flip = false;  // No flip
```

## Model Path

### Change Model Location

In `app.js`, line ~7:
```javascript
// Current: model in my_model/ folder
const URL = "./my_model/";

// Examples:
const URL = "/models/leaf/";      // Root relative
const URL = "../models/";          // Parent directory
const URL = "https://example.com/model/";  // Remote URL
```

## Prediction Settings

### Update Prediction Frequency

In `app.js`, the `loop()` function runs at 60fps by default.

To change frequency:
```javascript
// In loop() function
let predictions = 0;
let updateFrequency = 2;  // Update every 2 frames

async function loop() {
    if (!isRunning) return;
    
    webcam.update();
    
    // Only predict every N frames
    if (predictions++ % updateFrequency === 0) {
        await predict();
    }
    
    window.requestAnimationFrame(loop);
}
```

### Minimum Confidence Threshold

Modify `predict()` function to filter results:
```javascript
async function predict() {
    if (!model) return;
    
    try {
        const prediction = await model.predict(webcam.canvas);
        const threshold = 0.3;  // 30% minimum confidence
        
        for (let i = 0; i < maxPredictions; i++) {
            const probability = prediction[i].probability;
            
            // Only show predictions above threshold
            if (probability > threshold) {
                document.getElementById("bar-" + i).style.width = 
                    (probability * 100) + "%";
            } else {
                document.getElementById("bar-" + i).style.width = "0%";
            }
        }
    } catch (error) {
        console.error("Prediction error:", error);
    }
}
```

## UI Customization

### Change Colors

In `style.css`:
```css
/* Primary gradient (buttons, headers) */
header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Change to your colors */
header {
    background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
}

/* Prediction bar color */
.prediction-fill {
    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

/* Change to your colors */
.prediction-fill {
    background: linear-gradient(90deg, #00D4FF 0%, #0099FF 100%);
}
```

### Change Font Family

In `style.css`:
```css
/* Current */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Examples */
body {
    font-family: 'Roboto', sans-serif;           /* Clean */
    font-family: 'Inter', sans-serif;            /* Modern */
    font-family: 'Georgia', serif;               /* Classic */
    font-family: 'Courier New', monospace;       /* Code-like */
}
```

### Change Spacing

In `style.css`:
```css
/* Adjust padding */
main {
    padding: 40px 20px;  /* Increase for more space */
}

/* Adjust gap between items */
.content-wrapper {
    gap: 30px;  /* Increase/decrease space */
}
```

### Change Border Radius

In `style.css`:
```css
/* Current: 15px rounded corners */
.container {
    border-radius: 15px;
}

/* Examples */
border-radius: 0px;    /* Square */
border-radius: 5px;    /* Subtle */
border-radius: 20px;   /* More rounded */
border-radius: 50%;    /* Circle */
```

## Advanced JavaScript

### Add Logging for Debugging

In `app.js`:
```javascript
async function predict() {
    if (!model) return;
    
    try {
        const prediction = await model.predict(webcam.canvas);
        
        // Log top prediction
        const topPrediction = prediction.reduce((max, p) => 
            p.probability > max.probability ? p : max
        );
        console.log(`Top: ${topPrediction.className} - ${(topPrediction.probability * 100).toFixed(1)}%`);
        
        // Rest of predictions...
    } catch (error) {
        console.error("Prediction error:", error);
    }
}
```

### Add Recording/Export Feature

```javascript
// Add download predictions to CSV
function downloadResults() {
    const timestamp = new Date().toISOString();
    const data = predictions.map(p => 
        `${timestamp},${p.className},${p.probability}`
    ).join('\n');
    
    const blob = new Blob([data], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'predictions.csv';
    a.click();
}
```

### Add Multiple Models

```javascript
let models = {};

async function initModels() {
    // Load multiple models
    models.leaves = await tmImage.load("./models/leaves/model.json", 
                                       "./models/leaves/metadata.json");
    models.flowers = await tmImage.load("./models/flowers/model.json",
                                        "./models/flowers/metadata.json");
    models.fruits = await tmImage.load("./models/fruits/model.json",
                                       "./models/fruits/metadata.json");
}

async function predictAll() {
    for (let [name, model] of Object.entries(models)) {
        const prediction = await model.predict(webcam.canvas);
        console.log(`${name}: ${prediction[0].className}`);
    }
}
```

## Performance Tuning

### Reduce GPU Usage

In `app.js`:
```javascript
// Skip frames for lower power usage
let frameCount = 0;
async function loop() {
    if (!isRunning) return;
    
    webcam.update();
    
    // Only predict every 3 frames
    if (frameCount++ % 3 === 0) {
        await predict();
    }
    
    window.requestAnimationFrame(loop);
}
```

### Cache Model Predictions

```javascript
let lastPrediction = null;
let predictionCache = 0;
const CACHE_FRAMES = 5;  // Cache for 5 frames

async function predict() {
    if (predictionCache++ < CACHE_FRAMES) {
        // Use cached prediction
        return lastPrediction;
    }
    
    predictionCache = 0;
    lastPrediction = await model.predict(webcam.canvas);
    return lastPrediction;
}
```

## Deployment

### GitHub Pages Setup

1. Create `gh-pages` branch
2. Update model URL:
```javascript
// Replace:
const URL = "./my_model/";

// With your repo:
const URL = "https://yourusername.github.io/leafdetector/my_model/";
```

3. Push to GitHub
4. Enable GitHub Pages in Settings

### Environment Variables

Create `.env` file:
```
VITE_MODEL_URL=./my_model/
VITE_API_URL=https://api.example.com
VITE_DEBUG=false
```

Load in JavaScript:
```javascript
const MODEL_URL = process.env.VITE_MODEL_URL || "./my_model/";
const DEBUG = process.env.VITE_DEBUG === 'true';
```

## Security

### Add Password Protection

```html
<script>
    function passwordPrompt() {
        const pwd = prompt("Enter password:");
        if (pwd !== "your-password-123") {
            document.body.innerHTML = "<h1>Access Denied</h1>";
            return false;
        }
        return true;
    }
</script>

<body onload="passwordPrompt()">
    <!-- rest of content -->
</body>
```

### CORS Headers (for remote models)

In `serve.py`:
```python
self.send_header('Access-Control-Allow-Origin', '*')
self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
```

## Testing & Monitoring

### Add Performance Monitoring

```javascript
let frameTime = 0;
let totalFrames = 0;

async function predict() {
    const startTime = performance.now();
    
    // ... prediction code ...
    
    const endTime = performance.now();
    frameTime = endTime - startTime;
    totalFrames++;
    
    if (totalFrames % 30 === 0) {
        console.log(`Avg frame time: ${frameTime.toFixed(2)}ms`);
    }
}
```

### Add Model Evaluation

```javascript
async function evaluateAccuracy(testImages) {
    let correct = 0;
    
    for (let img of testImages) {
        const prediction = await model.predict(img);
        const topClass = prediction.reduce((max, p) => 
            p.probability > max.probability ? p : max
        );
        
        if (topClass.className === img.expectedClass) {
            correct++;
        }
    }
    
    const accuracy = (correct / testImages.length) * 100;
    console.log(`Accuracy: ${accuracy.toFixed(2)}%`);
}
```

---

**Remember:** Always test thoroughly before deploying changes!
