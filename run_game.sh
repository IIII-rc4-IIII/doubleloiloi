#!/bin/bash
PORT=$(grep '"port":' game-config.js | sed -E 's/.*: ([0-9]+).*/\1/')

# Free the port if an existing server instance is still running
EXISTING_PIDS=$(lsof -ti tcp:"$PORT" 2>/dev/null)
if [ -n "$EXISTING_PIDS" ]; then
    echo "Port $PORT is already in use (PID: $EXISTING_PIDS). Stopping existing server..."
    kill -9 $EXISTING_PIDS 2>/dev/null
    sleep 0.3
fi

echo "Starting local game server on port $PORT (with cache disabled)..."
echo "Open your browser to: http://localhost:$PORT"
(sleep 0.5 && open "http://localhost:$PORT") &
python3 -c "
import http.server, socketserver

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('', $PORT), NoCacheHandler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nShutting down server...')
        httpd.server_close()
"

