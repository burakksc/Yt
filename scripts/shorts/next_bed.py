#!/usr/bin/env python3
"""Alternate Shorts background music (user rule 2026-12-09: one Q, one O).
  python3 scripts/shorts/next_bed.py   -> prints next bed name and records it
Beds: video/public/gizem/bed_<name>.m4a
  cristales  = "Cristales" by Eugenio Mininni (Mixkit Music Free License)
  clean_soul = "Clean Soul" by Kevin MacLeod (incompetech.com), CC BY 4.0
"""
import os
BEDS = ['cristales', 'clean_soul']
CREDIT = {
    'cristales': 'Music: "Cristales" by Eugenio Mininni (Mixkit).',
    'clean_soul': 'Music: "Clean Soul" by Kevin MacLeod (incompetech.com), licensed under CC BY 4.0.',
}
STATE = os.path.join(os.path.dirname(__file__), '../../projects/gizem/last_bed.txt')

def next_bed():
    last = open(STATE).read().strip() if os.path.exists(STATE) else BEDS[-1]
    nxt = BEDS[(BEDS.index(last) + 1) % len(BEDS)] if last in BEDS else BEDS[0]
    open(STATE, 'w').write(nxt + '\n')
    return nxt

if __name__ == '__main__':
    b = next_bed(); print(b); print(CREDIT[b])
