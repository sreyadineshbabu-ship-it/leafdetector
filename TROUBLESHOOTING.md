# TROUBLESHOOTING GUIDE

## Common Issues and Solutions

### 1. Model Loading Errors

#### Issue: "Error: Failed to load resource"
```
Error: Failed to load resource: the server responded with a status of 404 (Not Found)
```

**Cause:** Model files not in `my_model/` folder

**Solution:**
- ✅ Verify `my_model/` directory exists
- ✅ Check files are present:
  - `model.json`
  - `metadata.json`
  - `weights.bin`
- ✅ File names are case-sensitive on Linux/Mac
- ✅ Check browser console (F12) for exact file path

---

### 2. Camera Not Working

#### Issue: "Permission denied" or no camera
**Causes:**
- Browser permissions blocked
- Camera already in use
- HTTPS required (some browsers)

**Solutions:**
- ✅ Check browser camera permissions:
  - Chrome: Settings → Privacy → Camera
  - Firefox: Settings → Privacy → Permissions → Camera
- ✅ Try a different browser
- ✅ Restart browser or clear cache
- ✅ Make sure no other app is using camera
- ✅ For HTTPS issues, use `http://localhost` instead

#### Issue: Webcam shows black screen
**Causes:**
- Camera not initialized properly
- JavaScript error

**Solutions:**
- ✅ Refresh the page
- ✅ Check console (F12 → Console tab) for errors
- ✅ Try different browser
- ✅ Restart computer
- ✅ Check if camera works in other apps

---

### 3. Poor Predictions

#### Issue: Model gives wrong predictions
**Causes:**
- Insufficient training data
- Training images not representative
- Poor lighting during use

**Solutions:**
- ✅ Retrain model with more images (100+ per class)
- ✅ Train with varied:
  - Lighting conditions
  - Angles (top, side, bottom views)
  - Backgrounds
  - Distances
- ✅ Use consistent lighting when testing
- ✅ Hold leaf steady in front of camera
- ✅ Make sure at least 50% of camera view is filled with leaf

#### Issue: All predictions equal (~25% each)
**Cause:** Model still training or corrupted

**Solutions:**
- ✅ Wait for model training to complete
- ✅ Re-export model from Teachable Machine
- ✅ Check `metadata.json` has your class names
- ✅ Verify `weights.bin` isn't corrupted

---

### 4. Server Issues

#### Issue: "Port 8000 already in use"
**Cause:** Another application using port 8000

**Solutions:**
```bash
# Use different port
python -m http.server 9000
# Open: http://localhost:9000

# Or find what's using port 8000:
# Windows:
netstat -ano | findstr :8000

# Mac/Linux:
lsof -i :8000
```

#### Issue: "Connection refused" error
**Cause:** Server not running

**Solutions:**
- ✅ Make sure `python -m http.server 8000` is running
- ✅ Check terminal shows: "Serving HTTP on 0.0.0.0 port 8000..."
- ✅ Don't close terminal window
- ✅ Try `http://127.0.0.1:8000` instead of `localhost`

#### Issue: Server starts but page won't load
**Causes:**
- File permissions
- Incorrect path

**Solutions:**
- ✅ Run terminal as Administrator (Windows)
- ✅ Make sure running from project root directory
- ✅ Try clearing browser cache (Ctrl+Shift+Delete)
- ✅ Try incognito/private browsing mode

---

### 5. Browser Compatibility

#### Chrome/Edge Issues
- ✅ Camera requires `http://localhost` or `https://`
- ✅ Clear cache if stale files loaded
- ✅ Disable extensions if having issues

#### Firefox Issues
- ✅ May need to grant permissions first
- ✅ Check `about:config` for security settings
- ✅ Try Firefox Developer Edition

#### Safari Issues
- ✅ Requires macOS 11+
- ✅ May need to enable WebGL
- ✅ Some TensorFlow operations unsupported

#### Mobile Browser Issues
- ✅ Use Chrome Mobile recommended
- ✅ Ensure HTTPS or localhost
- ✅ Some Android browsers may not support
- ✅ iOS Safari has limited TensorFlow support

---

### 6. JavaScript Errors

#### Issue: "Cannot read property 'load' of undefined"
**Cause:** Teachable Machine library not loaded

**Solutions:**
- ✅ Check internet connection
- ✅ Verify CDN links in `index.html`:
  ```html
  <script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@1"></script>
  <script src="https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8"></script>
  ```
- ✅ Check browser console for CDN errors
- ✅ Try different CDN version

#### Issue: "Cannot read property 'json' of undefined"
**Cause:** Model URL incorrect

**Solutions:**
- ✅ Verify `URL = "./my_model/"` in `app.js`
- ✅ Check files exist in that directory
- ✅ Try absolute path: `/my_model/`
- ✅ Check for typos in file names

---

### 7. Performance Issues

#### Issue: Laggy predictions or high CPU usage
**Causes:**
- Webcam resolution too high
- Browser running many tabs
- Slow computer

**Solutions:**
- ✅ Reduce webcam size in `app.js`:
  ```javascript
  webcam = new tmImage.Webcam(150, 150, flip); // Reduce 300 to 150
  ```
- ✅ Close other browser tabs
- ✅ Close other applications
- ✅ Use simpler browser (Chrome usually fastest)

---

### 8. HTTPS/Security Issues

#### Issue: "Not allowed to access webcam" with HTTPS
**Cause:** Self-signed certificate or non-HTTPS origin

**Solutions:**
- ✅ Use `http://localhost:PORT` (no HTTPS needed)
- ✅ Use `http://127.0.0.1:PORT`
- ✅ Deploy to HTTPS host (GitHub Pages, Netlify, etc.)
- ✅ Use localhost for development only

---

### 9. Getting Browser Console Errors

**How to see detailed errors:**

1. Press `F12` or `Ctrl+Shift+I` (Windows/Linux)
2. Click "Console" tab
3. Look for red error messages
4. Take screenshot or copy error text

**Common console errors:**
- `Failed to fetch` - Server not running
- `CORS error` - Server configuration issue
- `404 not found` - File missing
- `Uncaught TypeError` - JavaScript syntax error

---

### 10. Teachable Machine Issues

#### Issue: Model won't train
**Solutions:**
- ✅ Add more images (minimum 5 per class recommended)
- ✅ Ensure images are valid format (JPG, PNG)
- ✅ Clear browser cache
- ✅ Try different browser

#### Issue: Can't export model
**Solutions:**
- ✅ Wait for training to complete
- ✅ Try "Download my model" instead of "Upload my model"
- ✅ Check internet connection
- ✅ Try private browsing mode

---

## Debug Checklist

Before posting for help, verify:

- [ ] All files in correct locations
- [ ] Browser console has no red errors (F12)
- [ ] Webcam works in other apps
- [ ] Server is running and accessible
- [ ] Model files aren't corrupted
- [ ] You have good lighting
- [ ] Using supported browser
- [ ] Tried clearing cache and restarting

## Still Having Issues?

1. **Check the logs:**
   ```bash
   # Terminal/Command Prompt should show server logs
   # Browser console (F12) should show JavaScript errors
   ```

2. **Test model separately:**
   - Go to Teachable Machine
   - Use "Edit model"
   - Test with your webcam in Teachable Machine itself

3. **Try minimal setup:**
   - Rename `my_model` to `my_model_backup`
   - Test if page loads at all
   - This confirms if issue is model-related

4. **Check file permissions:**
   ```bash
   # Windows PowerShell:
   Get-Item my_model -Force

   # Mac/Linux:
   ls -la my_model/
   ```

---

**Need more help?**
- Teachable Machine: https://support.google.com/teachablemachine
- TensorFlow.js: https://js.tensorflow.org/
- Create GitHub issue with console errors
