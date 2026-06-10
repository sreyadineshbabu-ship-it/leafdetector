#!/usr/bin/env python3
"""
Simple HTTP server for running the Leaf Detection demo
Run this script from the project root directory
"""

import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add headers to prevent caching during development
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def run_server():
    """Start the HTTP server"""
    try:
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            print(f"🍃 Leaf Detection Demo Server")
            print(f"=" * 40)
            print(f"Server running at: http://localhost:{PORT}")
            print(f"Press Ctrl+C to stop the server")
            print(f"=" * 40)
            
            # Try to open browser automatically
            try:
                webbrowser.open(f"http://localhost:{PORT}")
                print(f"Opening browser...")
            except:
                print(f"Please open http://localhost:{PORT} in your browser")
            
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\nServer stopped.")
        sys.exit(0)
    except OSError as e:
        print(f"Error: {e}")
        print(f"Port {PORT} might be in use. Try a different port.")
        sys.exit(1)

if __name__ == "__main__":
    # Check if we're in the right directory
    if not os.path.exists("index.html"):
        print("Error: index.html not found in current directory")
        print("Please run this script from the project root directory")
        sys.exit(1)
    
    run_server()
