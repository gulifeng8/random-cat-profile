#!/usr/bin/env python3
"""Static file server for cat-profile frontend."""

from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

PORT = 3000


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    server = HTTPServer(("localhost", PORT), Handler)
    print(f"Server running at http://localhost:{PORT}")
    server.serve_forever()
