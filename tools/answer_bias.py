"""Report answer-length bias in the practice question data.

Usage: python3 tools/answer_bias.py [--strict] [--dump SET_ID [--fb]]
Flags questions where the correct option is clearly the longest, which lets
test-takers guess by length instead of knowledge.
"""
import html, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "practice" / "data"

def load(path):
    txt = path.read_text()
    return json.loads(txt[txt.index("] = ") + 4:].rstrip().rstrip(";"))

def plain(h):
    return html.unescape(re.sub(r"<[^>]+>", "", h))

def stats(q):
    lens = [len(plain(o)) for o in q["options"]]
    ans = q["answer"]
    best_wrong = max(l for i, l in enumerate(lens) if i not in ans)
    ans_len = min(lens[i] for i in ans)
    longest = ans_len > best_wrong
    ratio = ans_len / (sum(l for i, l in enumerate(lens) if i not in ans) / (4 - len(ans)))
    return longest, ratio, lens

def main():
    if "--dump" in sys.argv:
        sid = sys.argv[sys.argv.index("--dump") + 1]
        s = load(DATA / f"{sid}.js")
        for i, q in enumerate(s["questions"]):
            print(f"## {i} [{q['n']}] ans={','.join('ABCD'[a] for a in q['answer'])} :: {plain(q['stem'])}")
            for j, o in enumerate(q["options"]):
                print(f"  {'ABCD'[j]}{'*' if j in q['answer'] else ' '} {plain(o)}")
                if "--fb" in sys.argv:
                    print(f"      fb: {plain(q['fb'][j])}")
            if "--fb" in sys.argv:
                print(f"  EXPLAIN: {plain(q['explain'])}")
        return
    tot_long = tot = 0
    flagged = []
    for p in sorted(DATA.glob("*.js")):
        s = load(p)
        n_long = 0
        ratios = []
        for q in s["questions"]:
            longest, ratio, _ = stats(q)
            n_long += longest; ratios.append(ratio)
            # very short options (names, flags) can't be balanced by length
            if longest and ratio > 1.3 and sum(stats(q)[2]) / 4 >= 20:
                flagged.append(f"{s['id']} {q['n']} (x{ratio:.1f})")
        tot_long += n_long; tot += len(s["questions"])
        print(f"{s['id']:6} correct-is-longest {n_long:2}/{len(s['questions'])}  mean length ratio {sum(ratios)/len(ratios):.2f}")
    print(f"\nOVERALL correct-is-longest: {tot_long}/{tot} = {100*tot_long/tot:.0f}%  (chance is about 25%)")
    print(f"Flagged (longest and >1.3x the average wrong option; ignores options averaging under 20 chars): {len(flagged)}")
    if "--strict" in sys.argv and (tot_long / tot > 0.30 or flagged):
        sys.exit(1)

main()
