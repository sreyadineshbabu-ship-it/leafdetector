// Teachable Machine Image Model
// Reference: https://github.com/googlecreativelab/teachablemachine-community/tree/master/libraries/image

const MODEL_URL = "./my_model/";
let model = null;
let webcam = null;
let labelContainer = null;
let predictionSummary = null;
let uploadedImage = null;
let previewPlaceholder = null;
let maxPredictions = 0;
let isRunning = false;

async function loadModel() {
    if (model) {
        return;
    }

    updateStatus("Loading model...");
    const modelURL = MODEL_URL + "model.json";
    const metadataURL = MODEL_URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();
}

async function init() {
    try {
        await loadModel();
        updateStatus("Setting up webcam...");

        const flip = true;
        webcam = new tmImage.Webcam(300, 300, flip);
        await webcam.setup();
        await webcam.play();

        isRunning = true;
        updateStatus("Running live detection...");

        document.getElementById("start-btn").disabled = true;
        document.getElementById("stop-btn").disabled = false;

        const webcamContainer = document.getElementById("webcam-container");
        webcamContainer.innerHTML = "";
        webcamContainer.appendChild(webcam.canvas);

        clearUploadPreview();
        labelContainer.innerHTML = "";
        predictionSummary.innerHTML = '<p class="placeholder">Live webcam predictions are displayed here.</p>';

        setupPredictionItems();
        window.requestAnimationFrame(loop);
    } catch (error) {
        console.error("Error during initialization:", error);
        updateStatus("Error: " + error.message);
        alert("Error initializing the model. Make sure your model files are in the './my_model/' directory.\n\nError: " + error.message);
    }
}

function setupPredictionItems() {
    if (!labelContainer) return;

    labelContainer.innerHTML = "";
    for (let i = 0; i < maxPredictions; i++) {
        const predictionDiv = document.createElement("div");
        predictionDiv.className = "prediction-item";
        predictionDiv.id = "prediction-" + i;

        const label = document.createElement("div");
        label.className = "prediction-label";
        label.id = "label-" + i;

        const barContainer = document.createElement("div");
        barContainer.className = "prediction-bar";

        const fillBar = document.createElement("div");
        fillBar.className = "prediction-fill";
        fillBar.id = "bar-" + i;
        fillBar.style.width = "0%";

        const percentage = document.createElement("div");
        percentage.className = "prediction-percentage";
        percentage.id = "percentage-" + i;

        barContainer.appendChild(fillBar);
        predictionDiv.appendChild(label);
        predictionDiv.appendChild(barContainer);
        predictionDiv.appendChild(percentage);
        labelContainer.appendChild(predictionDiv);
    }
}

async function loop() {
    if (!isRunning) return;

    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {
    if (!model || !webcam) return;

    try {
        const prediction = await model.predict(webcam.canvas);
        displayPredictionResults(prediction);
    } catch (error) {
        console.error("Error during prediction:", error);
    }
}

function displayPredictionResults(prediction) {
    if (!prediction || prediction.length === 0) {
        return;
    }

    if (!labelContainer || labelContainer.children.length === 0) {
        setupPredictionItems();
    }

    updatePredictionSummary(prediction);

    for (let i = 0; i < maxPredictions; i++) {
        const classPrediction = prediction[i].className;
        const probability = prediction[i].probability;
        const percentage = (probability * 100).toFixed(1);

        const label = document.getElementById("label-" + i);
        const fillBar = document.getElementById("bar-" + i);
        const percentText = document.getElementById("percentage-" + i);

        if (label) label.innerText = classPrediction;
        if (fillBar) fillBar.style.width = percentage + "%";
        if (percentText) percentText.innerText = percentage + "%";
    }
}

function updatePredictionSummary(prediction) {
    if (!prediction || prediction.length === 0) {
        predictionSummary.innerHTML = '<p class="placeholder">No predictions available yet.</p>';
        return;
    }

    const topResult = prediction.reduce((prev, current) => {
        return current.probability > prev.probability ? current : prev;
    }, prediction[0]);

    predictionSummary.innerHTML = `
        <div class="prediction-summary-item">
            <div>
                <div class="prediction-summary-title">Top result</div>
                <div class="prediction-summary-label">${topResult.className}</div>
            </div>
            <div class="prediction-summary-value">${(topResult.probability * 100).toFixed(1)}%</div>
        </div>
    `;
}

function stopWebcam() {
    try {
        isRunning = false;

        if (webcam) {
            webcam.stop();
            webcam = null;
        }

        updateStatus("Stopped");

        document.getElementById("start-btn").disabled = false;
        document.getElementById("stop-btn").disabled = true;

        const webcamContainer = document.getElementById("webcam-container");
        webcamContainer.innerHTML = '<p class="placeholder">Camera stopped</p>';

        labelContainer.innerHTML = '<p class="placeholder">Results will appear here</p>';
        predictionSummary.innerHTML = '<p class="placeholder">Start the camera or upload an image to view results.</p>';
    } catch (error) {
        console.error("Error stopping webcam:", error);
        updateStatus("Error stopping camera");
    }
}

function updateStatus(text) {
    const statusText = document.getElementById("status-text");
    if (statusText) {
        statusText.innerText = text;
    }
}

function clearUploadPreview() {
    if (previewPlaceholder) {
        previewPlaceholder.style.display = "block";
    }
    if (uploadedImage) {
        uploadedImage.style.display = "none";
        uploadedImage.src = "";
    }
}

function showUploadPreview() {
    if (previewPlaceholder) {
        previewPlaceholder.style.display = "none";
    }
    if (uploadedImage) {
        uploadedImage.style.display = "block";
    }
}

async function classifyUploadedImage(imageElement) {
    try {
        await loadModel();
        if (!labelContainer || labelContainer.children.length === 0) {
            setupPredictionItems();
        }

        const prediction = await model.predict(imageElement);
        updatePredictionSummary(prediction);
        displayPredictionResults(prediction);
        updateStatus("Image classified successfully");
    } catch (error) {
        console.error("Error classifying uploaded image:", error);
        updateStatus("Error classifying image");
    }
}

function handleUpload(file) {
    if (!file) return;
    clearUploadPreview();

    const objectURL = URL.createObjectURL(file);
    uploadedImage.src = objectURL;
    uploadedImage.onload = async function() {
        showUploadPreview();
        await classifyUploadedImage(uploadedImage);
        URL.revokeObjectURL(objectURL);
    };
}

document.addEventListener("DOMContentLoaded", function() {
    labelContainer = document.getElementById("label-container");
    predictionSummary = document.getElementById("prediction-summary");
    previewPlaceholder = document.getElementById("preview-placeholder");
    uploadedImage = document.getElementById("uploaded-image");

    const uploadInput = document.getElementById("image-upload");
    if (uploadInput) {
        uploadInput.addEventListener("change", function(event) {
            handleUpload(event.target.files[0]);
        });
    }

    updateStatus("Ready - Click 'Start Camera' or upload an image.");
});
