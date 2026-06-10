# Leaf Detection Demo Website

A real-time leaf classification web application built with Google's Teachable Machine Image Model.

## Overview

This demo website showcases leaf detection using a trained AI model. Point your webcam at a leaf, and the model will identify and classify it in real-time with confidence scores.

## Project Structure

```
leafdetector/
├── index.html          # Main HTML file
├── style.css           # Styling
├── app.js              # JavaScript application logic
├── my_model/           # Your Teachable Machine model files
│   ├── model.json
│   ├── metadata.json
│   └── weights.bin
└── README.md           # This file
```

## Setup Instructions

### 1. Export Your Model from Teachable Machine

1. Go to [Google Teachable Machine](https://teachablemachine.withgoogle.com/)
2. Train your leaf classification model
3. Click **Export Model**
4. Choose **TensorFlow.js** format
5. Select **Download my model**
6. Extract the downloaded files

### 2. Add Model Files to Project

1. Create a folder named `my_model` in the project root directory
2. Copy the following files from your exported model into `my_model/`:
   - `model.json`
   - `metadata.json`
   - `weights.bin`

### 3. Run the Application

#### Option A: Using Python (Simple HTTP Server)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open `http://localhost:8000` in your browser.

#### Option B: Using Node.js
```bash
npx http-server
```

#### Option C: Using Live Server (VS Code)
1. Install the Live Server extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Usage

1. Click the **"Start Camera"** button
2. Allow browser to access your webcam
3. Point the camera at different leaves
4. Watch real-time predictions appear in the right panel
5. Each prediction shows the confidence percentage

## Features

- 🎥 Real-time webcam feed
- 🤖 AI-powered leaf classification
- 📊 Confidence scores for each prediction
- 📱 Responsive mobile-friendly design
- 🎨 Modern, user-friendly interface
- 🔄 Start/Stop camera controls
- ✨ Live prediction updates

## Browser Support

- Chrome/Chromium
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Model Not Loading
- Ensure `my_model/` folder exists in the project root
- Verify all three files are present: `model.json`, `metadata.json`, `weights.bin`
- Check browser console for error messages (F12)

### No Webcam Access
- Check browser permissions for camera access
- Make sure HTTPS is used (required by some browsers) or run on localhost
- Try a different browser if the issue persists

### Poor Detection Results
- Ensure good lighting conditions
- Position the leaf clearly in the center of the camera view
- Train your Teachable Machine model with diverse leaf images and angles
- Use consistent lighting during both training and testing

## Technical Details

- **Framework**: Vanilla JavaScript
- **ML Library**: TensorFlow.js with Teachable Machine Image API
- **Webcam**: Teachable Machine Webcam utility
- **Styling**: Pure CSS with responsive design
- **Server**: Any simple HTTP server (Python, Node.js, etc.)

## Dependencies

- TensorFlow.js (loaded from CDN)
- Teachable Machine Image Library (loaded from CDN)

No npm installation required!

## Files Overview

### index.html
Contains the HTML structure with:
- Header with title
- Control buttons (Start/Stop camera)
- Webcam display container
- Predictions display area
- Information sections
- CDN links for TensorFlow.js and Teachable Machine

### style.css
Modern styling featuring:
- Gradient background
- Responsive grid layout
- Animated buttons
- Prediction bars with animations
- Mobile-friendly design
- Professional color scheme

### app.js
Application logic including:
- Model loading and initialization
- Webcam setup and management
- Real-time prediction loop
- UI updates with results
- Error handling
- Start/Stop functionality

## Tips for Best Results

1. **Training**: Train your model with 50+ images per leaf type, captured from multiple angles and lighting conditions
2. **Backgrounds**: Use varied backgrounds during training to improve generalization
3. **Resolution**: Higher webcam resolution gives better results
4. **Distance**: Keep the leaf at a consistent distance from the camera
5. **Lighting**: Ensure consistent, natural lighting without harsh shadows

## License

This demo uses Google's Teachable Machine, which is free to use.

## Support

For issues with:
- **Teachable Machine**: Visit [Google Teachable Machine Docs](https://support.google.com/teachablemachine)
- **TensorFlow.js**: Check [TensorFlow.js Documentation](https://js.tensorflow.org/)
- **Model Export**: See [Teachable Machine Export Guide](https://github.com/googlecreativelab/teachablemachine-community)

## Next Steps

1. Export your trained Teachable Machine model
2. Place model files in the `my_model/` directory
3. Run a local server
4. Open the website and test the leaf detection!

Enjoy your leaf detection app! 🍃
