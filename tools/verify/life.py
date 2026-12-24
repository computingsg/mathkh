# Independent verification for the nine Cambodian "Maths in Life" pages (js/content/life.js and js/content/p*/life.js).
# Answers are recomputed by counting or searching where possible, not by the method shown in the solutions.
import itertools, json, os, subprocess
from fractions import Fraction as F

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
js = """
import { TOPICS } from './js/content/index.js';
const out = {};
for (const tid of ['p1L5', 'p2L6', 'p3L5', 'p3L6', 'p3L7', 'L3', 'p5L4', 'p5L5', 'p6L5']) for (const q of TOPICS[tid].practice)
  out[tid + '/' + q.id] = q.type === 'mcq' ? [].concat(q.answer) : q.blanks.map(b => b.answer);
console.log(JSON.stringify(out));
"""
stored = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
want = {}

# ---------------- p1L5: number words. A number is the sum of its words. ----------------
WORD = {'muoy': 1, 'pir': 2, 'bei': 3, 'buon': 4, 'pram': 5, 'dab': 10}
say = lambda s: sum(WORD[w] for w in s.split('-'))
want['p1L5/a'] = [len(range(5)) + len(range(3))]
want['p1L5/b'] = [next(k for k in range(10) if 5 + k == n) for n in (6, 8, 9)]
want['p1L5/c'] = [[4, 5, 9, 10].index(say('pram-buon'))]
want['p1L5/d'] = [next(k for k in range(11) if 5 + 3 + k == 10)]
want['p1L5/e'] = [say('pram-pir') + say('pram-bei')]
assert say('pram-muoy') == 6 and say('pram-pir') == 7
want['p1L5/f'] = [1]
want['p1L5/g'] = [say('dab-pram-bei')]
names = {n: next(c for r in (1, 2) for c in itertools.product(['pram', 'muoy', 'pir', 'bei', 'buon'], repeat=r) if sum(WORD[w] for w in c) == n and (r == 1 or c[0] == 'pram')) for n in range(1, 10)}
want['p1L5/h'] = [len({w for c in names.values() for w in c})]

# ---------------- p2L6: games ----------------
holes = [4] * 8 + [5] * 2
assert sum(holes) == 42 and min(a for a in range(43) if a > 42 - a) == 22
want['p2L6/a'] = [sum([4] * 4)]
want['p2L6/b'] = [len(list(itertools.product(range(2), range(10))))]
want['p2L6/c'] = [next(c for c in range(43) if c + 24 == 42)]
want['p2L6/d'] = [sum([5] * 4) - 13]
team = max(t for t in range(24) if 2 * t <= 23)
want['p2L6/e'] = [team, 23 - 2 * team]
want['p2L6/f'] = [next(s for s in range(43) if s + 19 == 42) - 19]
want['p2L6/g'] = [next(x for x in range(20) if 4 + 4 + x == 3 + 5 + 4 + 1)]
want['p2L6/h'] = next([c, d] for c in range(43) for d in range(43) if c + d == 42 and c == d + 6)

# ---------------- p3L5: krama squares, counted one by one ----------------
def cloth(cols, rows):
    n = [0, 0, 0]  # white, pink, dark red
    for r, c in itertools.product(range(rows), range(cols)):
        n[(r % 2 == 0) + (c % 2 == 0)] += 1
    return n
assert cloth(6, 4) == [6, 12, 6]
want['p3L5/a'] = [sum(cloth(8, 5))]
want['p3L5/b'] = [cloth(4, 4)[2]]
want['p3L5/c'] = ['RWB'.index(('RWB' * 9)[9])]
want['p3L5/d'] = [len(range(0, 150, 5))]
want['p3L5/e'] = [cloth(8, 6)[2], cloth(8, 6)[1]]
want['p3L5/f'] = [sum(1 for x, y in itertools.product(range(10), range(6)) if x in (0, 9) or y in (0, 5))]
want['p3L5/g'] = [('RWW' * 9)[:20].count('R')]
w, p, d = cloth(5, 5)
want['p3L5/h'] = [d, w, p]
want['p3L5/i'] = [sum(1 for r in range(2, 37) for c in range(r + 1, 37) if r * c == 36)]

# ---------------- L3: zero ----------------
val = lambda s: int(s.replace('•', '0'))
assert val('6•5') + 78 == 683
want['L3/a'] = [int('៤៧២')]  # Python reads Khmer digits
want['L3/b'] = [605 // 100, 605 // 10 % 10, 605 % 10]
want['L3/c'] = [[38, 380, 308, 803].index(int('៣០៨'))]
want['L3/d'] = [val('7•4'), val('5•3•'), val('9••2')]
want['L3/e'] = [['nothing', 4060, 460, 4600].index(4 * 1000 + 6 * 10)]
want['L3/f'] = [713 + 78, next(s for s in range(1000) if s + 78 == 900)]
want['L3/g'] = [len(range(683, 2026))]
nums = [int(''.join(t)) for t in itertools.permutations('6053') if t[0] != '0']
want['L3/h'] = [max(nums), min(nums), max(nums) - min(nums)]
want['L3/i'] = [sum('0' in str(n) for n in range(100, 200))]

# ---------------- p5L4: Tonle Sap. The graph data is read from the page's own source. ----------------
src = open(ROOT + '/js/content/p5/life.js', encoding='utf8').read()
depth = json.loads(src.split('const DEPTH = ')[1].split(';')[0])
assert len(depth) == 12 and F(16000, 2500) == F(64, 10)
want['p5L4/a'] = [depth[7], sum(v > 5 for v in depth)]
want['p5L4/b'] = [depth[9] - depth[4]]
want['p5L4/c'] = [F(120, 20)]
fr = F(2500, 16000)
want['p5L4/d'] = [fr.numerator, fr.denominator]
want['p5L4/e'] = [F(sum(depth), 12)]
want['p5L4/f'] = [F('6.5') - F('4.8') - F('0.4')]
before, after = 1 + F(1, 2), 9 + F(1, 2)
assert after - before == 8 and after == F(19, 2)
want['p5L4/g'] = [1]
want['p5L4/h'] = [next(t for t in range(17) if 1 + F(8, 16) * t == 6)]
rest = 45 * F(4, 5)
want['p5L4/i'] = [rest * F(3, 4) * 8000]

# ---------------- p6L5: money ----------------
R = 4000
interest = lambda p, r, y: sum(F(p * r, 100) for _ in range(y))
assert 20000 - F('2.5') * R == 10000 and interest(500000, 4, 3) == 60000
want['p6L5/a'] = [F('4.5') * R, F(26000, R)]
want['p6L5/b'] = [F(1500000 * 50, 100)]
want['p6L5/c'] = [interest(300000, 5, 1)]
want['p6L5/d'] = [5 * R - 13000]
assert F('4.75') * R - 18500 == 500
want['p6L5/e'] = [1]
want['p6L5/f'] = [600000 + interest(600000, 4, 3)]
save = 100 - 35 - 25 - 10
want['p6L5/g'] = [save, F(save * 360, 100)]
want['p6L5/h'] = [next(y for y in range(50) if 500000 + interest(500000, 4, y) == 600000)]
want['p6L5/i'] = [41 - F(41 * 4000, 4100)]

# ---------------- p3L6: timetables, minute by minute ----------------
M = lambda t: int(t.split(':')[0]) * 60 + int(t.split(':')[1])
clock = lambda m: [m % 1440 // 60, m % 60]
def span(a, b):  # minutes from a to the next time the clock shows b, counted one at a time
    n, t = 0, M(a)
    while t % 1440 != M(b):
        t, n = t + 1, n + 1
    return n
plan = [('Khmer', 40), ('Maths', 40), ('Break', 20), ('Science', 40), ('Khmer', 40), ('Break', 20), ('Art', 40)]
def starts(first):
    t, out = M(first), []
    for name, n in plan:
        out.append((name, t, t + n)); t += n
    return out
mon = starts('7:00')
page = open(os.path.join(ROOT, 'js/content/p3/life.js'), encoding='utf8').read()
for name, a, b in mon:
    assert "['%d:%02d', '%d:%02d', '%s']" % (*clock(a), *clock(b), name) in page
assert clock(mon[-1][2]) == [11, 0]
want['p3L6/a'] = clock(next(a for n, a, b in mon if n == 'Art'))
want['p3L6/b'] = [['Maths', 'Break', 'Science', 'Khmer'].index(next(n for n, a, b in mon if a <= M('9:00') < b))]
want['p3L6/c'] = [sum(b - a for n, a, b in mon if n == 'Break')]
week = [l.split("['")[1].split("']")[0].split("', '") for l in page.split('const WEEK = {')[1].split('};')[0].strip().split('\n')]
assert len(week) == 5 and all(len(d) == 5 for d in week) and week[0] == [n for n, *_ in mon if n != 'Break']
count = lambda s: sum(d.count(s) for d in week)
want['p3L6/d'] = [count('Maths'), count('Khmer') - count('Maths')]
want['p3L6/e'] = [i for i, d in enumerate(week) if 'PE' in d]
vans = [('6:30', '8:00'), ('7:15', '8:45'), ('8:30', '10:15')]
want['p3L6/f'] = [max((i for i, v in enumerate(vans) if M(v[1]) <= M('9:00')), key=lambda i: M(vans[i][0]))]
want['p3L6/g'] = [max(span(*v) for v in vans)]
assert [span(*v) for v in vans].count(105) == 1 and span(*vans[2]) == 105
want['p3L6/h'] = clock(next(a for n, a, b in starts('1:00') if n == 'Science'))
want['p3L6/i'] = clock(M('7:00') + sum([40] * 6 + [15] * 2))

# ---------------- p3L7: chance ----------------
want['p3L7/a'] = [1]  # 7 is not on a dice numbered 1 to 6
want['p3L7/b'] = [2]  # 1 white out of 8: possible, but under half
want['p3L7/c'] = [max(range(3), key=lambda i: F(['rrrwww', 'rrrrrw', 'rrwwww'][i].count('r'), 6))]
rain = [F(1, 31), F(14, 31), F(22, 30), F(3, 31)]
want['p3L7/d'] = [rain.index(max(rain))]
records = [F(4, 5), F(5, 10)]
want['p3L7/j'] = [records.index(max(records)) if records[0] != records[1] else 2]
want['p3L7/e'] = [sum(1 for n in range(1, 7) if n > 4), sum(1 for n in range(1, 7) if n <= 4)]
want['p3L7/f'] = [next(k for k in range(20) if 4 + k == 9)]
want['p3L7/g'] = [2]
want['p3L7/h'] = [max(b for b in range(1, 11) if b < 10 - b)]
want['p3L7/i'] = [next(n for n in range(1, 8) if all('r' in c for c in itertools.combinations('rrrrwww', n)))]

# ---------------- p5L5: 24-hour time ----------------
hm = lambda n: [n // 60, n % 60]
assert hm(span('22:17', '04:48')) == [6, 31] and span('04:48', '10:48') == 360
want['p5L5/a'] = clock(M('3:25') + 720) + clock(M('9:40') + 720)
want['p5L5/b'] = clock(M('18:30') - 720)
want['p5L5/c'] = [0]
want['p5L5/d'] = hm(span('12:30', '18:45'))
want['p5L5/e'] = hm(span('23:30', '05:15'))
want['p5L5/f'] = clock(M('05:00') - 35 - 40)
assert hm(span('22:30', '04:45')) == [6, 15] and hm(span('04:45', '22:30')) == [17, 45]
want['p5L5/g'] = [1]
want['p5L5/h'] = clock(M('21:45') + 155)
real, shown = M('08:00'), F(M('08:00'))
while real < M('20:00'):
    real, shown = real + 60, shown + 58
want['p5L5/i'] = clock(int(shown))

bad = [k for k in sorted(set(stored) | set(want)) if [F(str(x)) for x in stored.get(k, [])] != [F(x) for x in want.get(k, [])]]
for k in bad:
    print('MISMATCH', k, 'stored', stored.get(k), 'computed', want.get(k))
print(f'{len(stored)} questions checked, {len(bad)} problems')
raise SystemExit(1 if bad else 0)
