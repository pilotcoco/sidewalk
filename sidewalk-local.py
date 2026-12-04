#!/usr/bin/env python3
"""Dependency-free, restartable local launcher for the Sidewalk demo."""
import argparse
import fcntl
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import ProxyHandler, build_opener

ROOT = Path(__file__).resolve().parent
DEMO = ROOT / 'sidewalk-demo'
RUNTIME = ROOT / '.sidewalk-local'
IDENTITY = 'sidewalk-local-' + hashlib.sha256(str(DEMO).encode()).hexdigest()[:16]
PORTS = range(4174, 4184)
HEALTH = '/__sidewalk_health'
HTTP = build_opener(ProxyHandler({}))


def probe(port):
    try:
        with HTTP.open(f'http://127.0.0.1:{port}{HEALTH}', timeout=.3) as response:
            data = json.loads(response.read(1024))
        return data if data.get('id') == IDENTITY else None
    except (OSError, ValueError):
        return None


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split('?', 1)[0] == HEALTH:
            payload = json.dumps({'id': IDENTITY, 'pid': os.getpid()}).encode()
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Content-Length', str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
        elif self.path == '/favicon.ico':
            self.send_response(204)
            self.end_headers()
        else:
            super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


def serve(port):
    server = ThreadingHTTPServer(('127.0.0.1', port), partial(Handler, directory=str(DEMO / 'dist')))
    server.daemon_threads = True
    server.serve_forever()


def ensure_server():
    if not (DEMO / 'dist/index.html').is_file():
        raise RuntimeError('Demo files are missing. Keep this launcher next to sidewalk-demo.')
    RUNTIME.mkdir(exist_ok=True)
    with (RUNTIME / 'launch.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        for port in PORTS:
            info = probe(port)
            if info:
                return {'url': f'http://127.0.0.1:{port}/', 'pid': info['pid'], 'reused': True}
        for port in PORTS:
            with (RUNTIME / 'server.log').open('ab') as log:
                process = subprocess.Popen(
                    [sys.executable, str(Path(__file__).resolve()), '--serve', str(port)],
                    stdin=subprocess.DEVNULL, stdout=log, stderr=log,
                    start_new_session=True, close_fds=True,
                )
            deadline = time.monotonic() + 5
            while time.monotonic() < deadline:
                info = probe(port)
                if info:
                    return {'url': f'http://127.0.0.1:{port}/', 'pid': info['pid'], 'reused': False}
                if process.poll() is not None:
                    break
                time.sleep(.1)
            if process.poll() is None:
                process.terminate()
                process.wait(timeout=3)
        raise RuntimeError('No local port is available. Use Sidewalk-demo.html instead.')


def open_demo(url):
    # Prefer Chrome for consistent microphone recording support on macOS.
    chrome = Path('/Applications/Google Chrome.app')
    command = ['open', '-a', str(chrome), url] if chrome.exists() else ['open', url]
    subprocess.run(command, check=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--serve', type=int)
    parser.add_argument('--no-open', action='store_true')
    args = parser.parse_args()
    if args.serve is not None:
        serve(args.serve)
        return
    try:
        result = ensure_server()
        if args.no_open:
            print(json.dumps(result))
        else:
            open_demo(result['url'])
            print('Sidewalk Demo 已打开。以后双击「打开 Sidewalk Demo.command」即可。')
            print(result['url'])
            print('可以关闭这个终端窗口；Demo 会继续运行。')
    except Exception as error:
        if args.no_open:
            raise
        standalone = DEMO / 'Sidewalk-demo.html'
        if standalone.is_file():
            open_demo(str(standalone))
            print('已打开无需服务的单文件版本。')
        else:
            print(str(error), file=sys.stderr)
            raise


if __name__ == '__main__':
    main()
