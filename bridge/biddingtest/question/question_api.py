"""叫牌答題亡的本機題庫 API。請一次只用一個程式寫入同一份題庫。"""

import json
from pathlib import Path
from tempfile import NamedTemporaryFile

BANK = Path(__file__).resolve().with_name("questions.json")
RANKS = "AKQJT98765432"


def _load_questions(path):
    """讀取既有題庫。新題庫請先建立內容為 [] 的 JSON 檔。"""
    with path.open(encoding="utf-8-sig") as file:
        questions = json.load(file)

    if not isinstance(questions, list):
        raise ValueError("題庫最外層必須是陣列")

    seen = set()
    for position, item in enumerate(questions, 1):
        index = item.get("index") if isinstance(item, dict) else None
        if type(index) is not int or index < 1 or index in seen:
            raise ValueError(f"第 {position} 筆題目的 index 無效或重複")
        seen.add(index)
    return questions


def _save_questions(questions, path):
    """先在同一個目錄寫完暫存檔，再替換原檔。"""
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent,
                            delete=False) as file:
        temp = Path(file.name)
        try:
            json.dump(questions, file, ensure_ascii=False, indent=2, allow_nan=False)
            file.write("\n")
            file.close()
            temp.replace(path)
        finally:
            if temp.exists():
                temp.unlink()


def validate_question(category, hand, bidding, answer):
    """回傳整理後的題目，不含題號。不讀寫檔案，輸入錯誤時拋出 ValueError。"""
    if not isinstance(category, str) or not category.strip():
        raise ValueError("請填寫分類")
    if not isinstance(hand, dict) or set(hand) != set("SHDC"):
        raise ValueError("手牌須有 S、H、D、C 四個欄位，缺門請填空字串")

    cards = {}
    for suit in "SHDC":
        if not isinstance(hand[suit], str):
            raise ValueError(f"{suit} 的手牌須為字串")
        ranks = "".join(hand[suit].upper().split()).replace("10", "T")
        if any(rank not in RANKS for rank in ranks):
            raise ValueError(f"{suit} 包含無效牌點")
        if len(set(ranks)) != len(ranks):
            raise ValueError(f"{suit} 有重複的牌")
        cards[suit] = "".join(sorted(ranks, key=RANKS.index))

    if sum(map(len, cards.values())) != 13:
        raise ValueError("手牌必須剛好 13 張")

    # 尚未有人叫牌時可傳 []。換行由出題者決定，問號由前端補上。
    if not isinstance(bidding, list):
        raise ValueError("叫牌過程須為二維陣列")
    rows = []
    for number, row in enumerate(bidding, 1):
        if not isinstance(row, list) or not row:
            raise ValueError(f"第 {number} 行須為非空的叫品陣列")
        calls = []
        for call in row:
            if not isinstance(call, str) or len(call.split()) != 1 or "?" in call:
                raise ValueError(f"第 {number} 行每格限一個叫品，請省略問號")
            calls.append(call.strip().upper())
        rows.append(calls)

    if not isinstance(answer, str) or len(answer.split()) != 1 or answer.strip() in ("?", "-", "0"):
        raise ValueError("請填寫一個答案")
    return {
        "category": category.strip(),  # MR 和 mR 代表不同分類
        "hand": cards,
        "bidding": rows,
        "answer": answer.strip().upper(),
    }


def add_question(category, hand, bidding, answer, *, path=BANK):
    """新增一題並回傳含 index 的字典。檔案錯誤由呼叫端處理。"""
    data = validate_question(category, hand, bidding, answer)
    path = Path(path)
    questions = _load_questions(path)
    index = max((q["index"] for q in questions), default=0) + 1
    question = {"index": index, **data}
    questions.append(question)
    _save_questions(questions, path)
    return question


"""
預設使用方法

from question.question_api import add_question

question = add_question(
    category="MR",
    hand={
        "S": "A93",
        "H": "K",
        "D": "QT932",
        "C": "JT86"
    },
    bidding=[
        ["-", "-", "1H", "P"]
    ],
    answer="1N"
)
"""