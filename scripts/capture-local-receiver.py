"""Receive public page data exported through browser navigation on loopback.

Authoring-only bridge; no cookies, browser credentials, or private account data.
Run locally while capturing, then stop it. Accepts only a fixed capture-name set.
"""
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import json
import argparse

ROOT = Path(__file__).resolve().parents[1] / 'data/brand-capture/raw'
NAMES = {'rarely-alike-products', 'square-circle-products', 'roaringwild-products',
         'rarely-alike-brand', 'square-circle-brand', 'roaringwild-brand',
         'medium-well-profile', 'cdou-profile', 'medium-well-notes', 'cdou-notes'}
parts = {}


class Receiver(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        url = urlsplit(self.path)
        name = url.path.strip('/')
        if name not in NAMES:
            self.send_error(404)
            return
        try:
            q = parse_qs(url.query)
            index, total = int(q['part'][0]), int(q['total'][0])
            if not (0 <= index < total <= 300):
                raise ValueError('Invalid part')
            parts.setdefault(name, {})[index] = q['data'][0]
            saved = len(parts[name]) == total
            if saved:
                data = json.loads(''.join(parts[name][i] for i in range(total)))
                ROOT.mkdir(parents=True, exist_ok=True)
                (ROOT / (name + '.json')).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
                del parts[name]
                print(f'Saved {name}.json', flush=True)
            body = f'Captured {name}: {index + 1}/{total}. Saved: {saved}'.encode()
            self.send_response(200)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        except (ValueError, KeyError, json.JSONDecodeError):
            self.send_error(400, 'Invalid capture')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--output-dir', type=Path, default=ROOT)
    parser.add_argument('--names', nargs='+', default=sorted(NAMES))
    parser.add_argument('--port', type=int, default=8766)
    args = parser.parse_args()
    ROOT = args.output_dir.resolve()
    NAMES = set(args.names)
    print(f'Capture receiver: http://127.0.0.1:{args.port} (loopback only); output={ROOT}', flush=True)
    HTTPServer(('127.0.0.1', args.port), Receiver).serve_forever()
