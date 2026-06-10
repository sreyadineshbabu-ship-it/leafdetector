# 📁 Project File Reference

## Quick Overview

```
leafdetector/
│
├── 📄 index.html              ← Main webpage (open this in browser)
├── 🎨 style.css               ← Styling and appearance
├── ⚙️  app.js                 ← Application logic
│
├── 🚀 start_server.bat        ← Quick launcher for Windows
├── 🐍 serve.py                ← Python server script
│
├── 📚 README.md               ← Full documentation
├── ⚡ SETUP.md                ← Quick start guide
├── 🔧 TROUBLESHOOTING.md      ← Problem solutions
├── .gitignore                 ← Git configuration
│
└── 📦 my_model/               ← Your model files go here
    ├── model.json             ← Model architecture
    ├── metadata.json          ← Class labels and info
    ├── weights.bin            ← Trained weights
    └── README.md              ← Instructions for this folder
```

## File Descriptions

### Core Application Files

#### `index.html` 
- **Purpose:** Main webpage structure
- **Contains:** HTML layout, buttons, camera display area, prediction display
- **CDN Links:** TensorFlow.js and Teachable Machine libraries
- **Size:** ~2 KB

#### `style.css`
- **Purpose:** Visual styling and layout
- **Features:** Gradient backgrounds, responsive design, animations
- **Supports:** Desktop and mobile devices
- **Size:** ~5 KB

#### `app.js`
- **Purpose:** Application logic and predictions
- **Key Functions:**
  - `init()` - Initialize webcam and model
  - `loop()` - Prediction loop
  - `predict()` - Run inference
  - `stopWebcam()` - Stop camera
- **Size:** ~4 KB

### Documentation Files

#### `README.md`
- **What:** Complete project documentation
- **Includes:** Features, setup, usage, troubleshooting, tips
- **Read this if:** You need comprehensive information

#### `SETUP.md`
- **What:** Quick start guide
- **Steps:** Train model, add files, start server, use app
- **Read this if:** You want to get started quickly

#### `TROUBLESHOOTING.md`
- **What:** Problem solving guide
- **Covers:** Common issues and solutions
- **Read this if:** Something isn't working

#### `FILE_REFERENCE.md`
- **What:** This file - overview of all files
- **Read this if:** You're new to the project

### Server/Launch Files

#### `start_server.bat`
- **Purpose:** Easy server launcher for Windows
- **What it does:** Starts Python server and opens browser
- **Usage:** Double-click to run
- **Size:** ~1 KB

#### `serve.py`
- **Purpose:** Python HTTP server
- **Features:** Auto-open browser, no-cache headers
- **Usage:** `python serve.py` or `python3 serve.py`
- **Size:** ~2 KB

### Configuration Files

#### `.gitignore`
- **Purpose:** Git file exclusions
- **Excludes:** OS files, IDE files, node_modules, Python cache
- **Usage:** Automatic (if using Git)

### Model Directory

#### `my_model/`
- **Purpose:** Store your trained model files
- **Required Files:**
  - `model.json` - 50-200 KB (model definition)
  - `metadata.json` - 1-5 KB (class names and info)
  - `weights.bin` - 10-50 MB (trained weights)

---

## File Sizes Summary

| File | Size | Type |
|------|------|------|
| index.html | ~2 KB | HTML |
| style.css | ~5 KB | CSS |
| app.js | ~4 KB | JavaScript |
| README.md | ~8 KB | Documentation |
| SETUP.md | ~5 KB | Documentation |
| TROUBLESHOOTING.md | ~8 KB | Documentation |
| serve.py | ~2 KB | Python |
| start_server.bat | ~1 KB | Batch |

**Total (without model):** ~35 KB
**With model:** ~15-50 MB (depends on model file size)

---

## Which File to Edit?

### Want to change appearance?
→ Edit `style.css`

### Want to modify functionality?
→ Edit `app.js`

### Want to change layout/structure?
→ Edit `index.html`

### Want to change page content?
→ Edit `index.html` or `README.md`

### Need to add features?
→ Edit `app.js` first, then update `index.html` if needed

---

## File Dependencies

```
index.html
├── Requires: style.css
├── Requires: app.js
├── Loads from CDN:
│   ├── TensorFlow.js
│   └── Teachable Machine Image
└── Uses: my_model/
    ├── model.json
    ├── metadata.json
    └── weights.bin

app.js
├── Depends on: TensorFlow.js (from CDN)
├── Depends on: Teachable Machine (from CDN)
└── Loads from: my_model/ directory

serve.py
└── Serves: All files in current directory
```

---

## Loading Sequence

When you open the webpage in browser:

1. ✅ Browser loads `index.html`
2. ✅ `index.html` loads `style.css` (styling applied)
3. ✅ `index.html` loads libraries from CDN (TensorFlow.js, Teachable Machine)
4. ✅ `index.html` loads `app.js` (JavaScript ready)
5. ⏳ User clicks "Start Camera"
6. ✅ `app.js` loads `my_model/model.json`
7. ✅ `app.js` loads `my_model/metadata.json`
8. ✅ `app.js` loads `my_model/weights.bin`
9. ✅ Camera initializes
10. 🔄 Predictions loop starts

---

## Quick Access

**To modify the UI:**
- `index.html` - Add/remove elements
- `style.css` - Change colors, sizes, layouts

**To modify behavior:**
- `app.js` - Change detection logic, update frequency, etc.

**To modify deployment:**
- `serve.py` - Change port, host, etc.
- `start_server.bat` - Change startup options

**To understand issues:**
- `TROUBLESHOOTING.md` - Common problems and fixes

**To understand everything:**
- `README.md` - Complete documentation

---

## Model File Location

Files must be in exactly this structure:
```
leafdetector/
└── my_model/
    ├── model.json
    ├── metadata.json
    └── weights.bin
```

### How to get these files:

1. Train model at: https://teachablemachine.withgoogle.com/
2. Export as "TensorFlow.js"
3. Download the ZIP
4. Extract and copy these 3 files to `my_model/` folder

---

## Editing Workflow Example

**Scenario: Change button colors**

1. Open `style.css`
2. Find: `.btn-primary` section
3. Change: `background:` color
4. Save file
5. Refresh browser (Ctrl+R or F5)
6. New color appears!

**Scenario: Make webcam larger**

1. Open `app.js`
2. Find: `webcam = new tmImage.Webcam(300, 300, flip);`
3. Change: `300, 300` to `400, 400` (or desired size)
4. Also in `style.css`, find `.webcam-box`
5. Change: `max-width: 400px;` to `max-width: 500px;`
6. Save both files
7. Refresh browser

---

## File Permissions

On Mac/Linux, you might need to make scripts executable:

```bash
chmod +x serve.py
chmod +x start_server.bat  # Not needed on Windows
```

---

## Backup Tips

Before making changes, backup:

```bash
# Create backup
cp -r leafdetector leafdetector_backup

# Or use your IDE's version control (Git)
git init
git add .
git commit -m "Initial commit"
```

---

## Next Steps

1. **Read:** Check `SETUP.md` for quick start
2. **Train:** Create model at Teachable Machine
3. **Add:** Copy model files to `my_model/`
4. **Launch:** Run `start_server.bat` (Windows) or `python serve.py`
5. **Test:** Open browser and try detection
6. **Customize:** Edit files to personalize

---

## Additional Resources

- **Teachable Machine:** https://teachablemachine.withgoogle.com/
- **TensorFlow.js Docs:** https://js.tensorflow.org/
- **CDN Status:** https://www.cdnjs.com/
- **Learn Web Development:** https://developer.mozilla.org/

---

Happy detecting! 🍃
