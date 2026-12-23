"""終端機出題工具。加上 --test 可使用獨立的 test.json。"""

import argparse
import sys
from pathlib import Path

# 直接執行 scripts/newQuestion.py 時，讓 Python 找得到同層的 question 目錄。
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from question.question_api import BANK, add_question, validate_question

CATEGORIES = ("MR", "mR", "1o1", "1o1c", "1N")
SUITS = {"S": "♠ 黑桃", "H": "♥ 紅心", "D": "♦ 方塊", "C": "♣ 梅花"}


def input_category():
    for i, name in enumerate(CATEGORIES, 1):
        print(f"{i}. {name}")
    while True:
        value = input("分類編號或名稱（區分大小寫）：").strip()
        if value in CATEGORIES:
            return value
        for i, name in enumerate(CATEGORIES, 1):
            if value == str(i):
                return name
        print("請選擇上列分類。")


def input_bidding():
    print("叫牌每行一輪，用空格分隔。空行或單獨輸入 ? 結束。")
    rows = []
    while True:
        line = input("> ").strip()
        if line in ("", "?"):
            return rows
        rows.append(line.split())


def input_question():
    category = input_category()
    print("依序輸入手牌，缺門直接按 Enter。")
    hand = {key: input(f"{label}：") for key, label in SUITS.items()}
    bidding = input_bidding()
    answer = input("標準答案：")
    return validate_question(category, hand, bidding, answer)


def preview(question):
    print("\n分類", question["category"])
    for key, label in SUITS.items():
        print(label, question["hand"][key] or "缺門")
    print("叫牌過程")
    for row in question["bidding"]:
        print(" ".join(row))
    print("?")
    print("標準答案", question["answer"])


def main():
    parser = argparse.ArgumentParser(description="叫牌答題亡 · 新增題目")
    parser.add_argument("--test", action="store_true", help="使用 question/test.json")
    args = parser.parse_args()
    path = BANK
    if args.test:
        path = BANK.with_name("test.json")
        if path.resolve() == BANK.resolve():
            raise ValueError("測試路徑指向正式題庫，停止操作")
        if not path.exists():
            with path.open("x", encoding="utf-8") as file:
                file.write("[]\n")

    print("測試題庫" if args.test else "正式題庫", path)
    print("輸入時可按 Ctrl+C 離開。")
    while True:
        try:
            question = input_question()
        except ValueError as error:
            print(f"輸入有誤，尚未儲存。{error}")
            if input("重新輸入此題？[y/N] ").strip().lower() == "y":
                continue
            return

        preview(question)
        if input("確認儲存？[y/N] ").strip().lower() == "y":
            saved = add_question(**question, path=path)
            print(f"已儲存第 {saved['index']} 題。")
        else:
            print("已取消這一題。")
        if input("繼續新增？[y/N] ").strip().lower() != "y":
            return


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\n已結束輸入。")
    except (OSError, ValueError) as error:
        sys.exit(f"題庫操作失敗，請檢查檔案及格式。{error}")
