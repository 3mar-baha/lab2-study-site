#!/usr/bin/env python3
"""Run each job (a compiled program) under a pty with echo disabled, feeding the
authored interactive lines one at a time and recording what the program printed
before each typed line. Writes a JSON list:
[{id, ok, exit, segments:[{t:'out'|'in', text}], note}]
Usage: python3 pty-run.py jobs.json results.json
"""
import os, pty, select, sys, time, json, subprocess, termios


def run_job(job):
    exe = job['exe']
    lines = job.get('lines') or []
    master, slave = pty.openpty()
    attrs = termios.tcgetattr(slave)
    attrs[3] &= ~termios.ECHO
    termios.tcsetattr(slave, termios.TCSANOW, attrs)
    p = subprocess.Popen([exe], stdin=slave, stdout=slave, stderr=slave,
                         close_fds=True, cwd=os.path.dirname(exe))
    os.close(slave)

    def drain(quiet=0.22, start=1.0):
        buf = b''
        t0 = time.time()
        last = time.time()
        while True:
            r, _, _ = select.select([master], [], [], 0.04)
            if r:
                try:
                    d = os.read(master, 8192)
                except OSError:
                    break
                if not d:
                    break
                buf += d
                last = time.time()
            else:
                if time.time() - last > quiet and (buf or time.time() - t0 > start):
                    break
            if time.time() - t0 > 6:
                break
        return buf

    segs = []
    note = ''
    try:
        segs.append({'t': 'out', 'text': drain().decode('utf-8', 'replace')})
        for line in lines:
            if p.poll() is not None:
                note = 'exited before line: ' + line
                break
            os.write(master, (line + '\n').encode('utf-8'))
            segs.append({'t': 'in', 'text': line})
            segs.append({'t': 'out', 'text': drain().decode('utf-8', 'replace')})
        if p.poll() is None:
            segs.append({'t': 'out', 'text': drain(quiet=0.25, start=1.5).decode('utf-8', 'replace')})
        try:
            p.wait(timeout=4)
        except subprocess.TimeoutExpired:
            p.kill()
            note = note or 'timeout: program still running'
        tail = drain(quiet=0.12, start=0.15).decode('utf-8', 'replace')
        if tail:
            segs.append({'t': 'out', 'text': tail})
    finally:
        try:
            os.close(master)
        except OSError:
            pass
    return {'id': job['id'], 'ok': p.returncode == 0 and not note, 'exit': p.returncode,
            'segments': segs, 'note': note}


def main():
    jobs = json.load(open(sys.argv[1], encoding='utf-8'))
    out = []
    for job in jobs:
        try:
            out.append(run_job(job))
        except Exception as e:  # keep going; report the failure per job
            out.append({'id': job.get('id'), 'ok': False, 'exit': None,
                        'segments': [], 'note': 'exception: ' + repr(e)})
    json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)


if __name__ == '__main__':
    main()
