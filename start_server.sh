#!/bin/bash
# Leaf Detection Demo - Server Launcher for Mac/Linux

echo ""
echo "======================================="
echo "  Leaf Detection Demo - Server"
echo "======================================="
echo ""

# Check if index.html exists
if [ ! -f "index.html" ]; then
    echo "Error: index.html not found!"
    echo "Please run this script from the project root directory."
    read -p "Press Enter to exit..."
    exit 1
fi

# Check Python availability
if command -v python3 &> /dev/null; then
    echo "Starting server with Python 3..."
    echo "Opening browser..."
    
    # Try to open browser (macOS)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        open "http://localhost:8000" 2>/dev/null || true
    fi
    
    python3 serve.py
elif command -v python &> /dev/null; then
    echo "Starting server with Python..."
    echo "Opening browser..."
    
    # Try to open browser (macOS)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        open "http://localhost:8000" 2>/dev/null || true
    fi
    
    python serve.py
else
    echo "Python not found!"
    echo ""
    echo "Please install Python or use the manual startup method:"
    echo ""
    echo "Option 1: Use VS Code Live Server extension"
    echo "  - Install Live Server extension"
    echo "  - Right-click index.html"
    echo "  - Select 'Open with Live Server'"
    echo ""
    echo "Option 2: Use Python directly"
    echo "  - Open Terminal in this folder"
    echo "  - Run: python3 -m http.server 8000"
    echo ""
    echo "Option 3: Use Node.js http-server"
    echo "  - Install: npm install -g http-server"
    echo "  - Run: http-server"
    echo ""
    read -p "Press Enter to exit..."
    exit 1
fi
