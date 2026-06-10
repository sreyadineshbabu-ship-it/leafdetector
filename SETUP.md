# Quick Start Guide - Leaf Detection Demo

## Prerequisites

You need:
1. A Teachable Machine trained model (see instructions below)
2. A modern web browser with webcam support
3. One of the server options below

## Step 1: Train Your Model (5-10 minutes)

1. Go to **[Google Teachable Machine](https://teachablemachine.withgoogle.com/)**
2. Click **"Get Started"**
3. Choose **"Image Project"**
4. Click **"Standard image model"**
5. Create two classes (or more):
   - Class 1: Photos of leaf type A
   - Class 2: Photos of leaf type B
   - (Optional) Add more leaf types
6. Upload at least 10-20 images per class from different angles
7. Click **"Train Model"** and wait for training to complete
8. Click **"Export Model"**
9. Select **"TensorFlow.js"**
10. Click **"Download my model"**
11. Extract the downloaded ZIP file

## Step 2: Add Your Model to the Project

1. Open the extracted model folder
2. Copy these three files:
   - `model.json`
   - `metadata.json`
   - `weights.bin`
3. Paste them into the `my_model/` folder in your project

Your project structure should look like:
```
leafdetector/
├── index.html
├── style.css
├── app.js
├── start_server.bat       (Windows)
├── serve.py               (Mac/Linux or Windows)
├── README.md
├── SETUP.md
└── my_model/
    ├── model.json         ← Your model files
    ├── metadata.json      ← Your model files
    └── weights.bin        ← Your model files
```

## Step 3: Start the Server

### Windows Users
**Easiest Option:**
- Double-click `start_server.bat`
- Your browser will open automatically at `http://localhost:8000`

**Alternative:**
- Open Command Prompt in this folder
- Run: `python -m http.server 8000`
- Open browser to `http://localhost:8000`

### Mac/Linux Users

**Option 1: Python (Recommended)**
```bash
python3 -m http.server 8000
# Or
python serve.py
```

**Option 2: Node.js**
```bash
npx http-server
```

**Option 3: VS Code Live Server**
- Install the "Live Server" extension in VS Code
- Right-click on `index.html`
- Select "Open with Live Server"

## Step 4: Use the App

1. Open your browser to `http://localhost:8000`
2. Click the **"Start Camera"** button
3. Grant camera permissions when prompted
4. Point your camera at different leaves
5. Watch the predictions update in real-time!

## Troubleshooting

### Q: "Model files not found" error
**A:** Make sure `model.json`, `metadata.json`, and `weights.bin` are in the `my_model/` folder

### Q: Camera won't start
**A:** Check browser camera permissions. Some browsers require HTTPS for camera access.

### Q: Poor prediction accuracy
**A:** Your Teachable Machine model needs more diverse training images. Train with:
- Different lighting conditions
- Different angles
- Different backgrounds
- At least 50+ images per leaf type

### Q: Port 8000 already in use
**A:** Use a different port:
```bash
python -m http.server 9000
# Then open: http://localhost:9000
```

### Q: "Can't reach server" error
**A:** 
- Make sure the server is running
- Check you're using `http://localhost:PORT` (not `https://`)
- Try a different browser
- Restart your computer if nothing works

## Next Steps

Once basic detection is working, try:
1. Training with more leaf types
2. Adding more training images for better accuracy
3. Testing with real leaves from your garden
4. Customizing the website appearance

## Getting Help

- **Teachable Machine Help**: https://support.google.com/teachablemachine
- **TensorFlow.js Docs**: https://js.tensorflow.org/
- **Browser Console**: Press F12 in browser to see detailed error messages

---

🍃 **Enjoy your leaf detection app!** 🍃
