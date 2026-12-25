from easygui import *
import re

with open(r"bridge\biddingtest\scripts\script.js", "r", encoding="utf-8") as f:
    x=f.read()

match = re.search(r"//標記用(\d+)", x)
number = int(match.group(1))
category=choicebox("類別", "", ["MR", "mR", "1o1", "1o1c", "1N", "lead"])
hand=f"♤{enterbox("S")} ♡{enterbox("H")} ♢{enterbox("D")} ♧{enterbox("C")}"
bidding=[]
t=""
while True:
    t1=enterbox(f"輸入叫牌。目前叫牌為：\n{t}")
    if t1=="":
        break
    bidding.append(t1.upper())
    if t1=="?":
        break
    t="\n".join(bidding)
answer=enterbox("答案")
x=x.replace(f"\n//標記用{number}", f'Q[{number}] = new Question({number+1}, "{category}", "{hand.upper()}", {bidding}, "{answer.lower()}");\n\n//標記用{number+1}', 1)
with open(r"bridge\biddingtest\scripts\script.js", "w", encoding="utf-8") as f:
    f.write(x)
codebox(x, "寫入成功")