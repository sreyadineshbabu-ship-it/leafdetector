# Place Your Teachable Machine Model Files Here

To get your leaf detection model working, follow these steps:

## Steps to Export Your Model

1. Go to [Google Teachable Machine](https://teachablemachine.withgoogle.com/)
2. Create a new Image Project
3. Train your leaf classification model with leaf images
4. Click the **Export Model** button
5. Choose **TensorFlow.js**
6. Click **Download my model**

## Files You'll Need

After downloading and extracting your model, place these three files in this directory:

- `model.json` - The model definition
- `metadata.json` - Model metadata and class labels
- `weights.bin` - The trained weights

## Directory Structure Expected

```
my_model/
├── model.json
├── metadata.json
└── weights.bin
```

Once you've added these files, your leaf detection app will be ready to use!

## Quick Start

1. Export model from Teachable Machine
2. Extract the files
3. Copy `model.json`, `metadata.json`, and `weights.bin` here
4. Run the web server (see README.md for instructions)
5. Open index.html in your browser
6. Click "Start Camera" and test your model!
