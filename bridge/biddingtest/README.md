# 叫牌答題亡

根據手牌和叫牌過程，練習判斷下一個叫品。練習模式會隨機排列題目，記錄答對、答錯和連擊次數，全部答完後顯示統計。

網站用 JavaScript 讀取 JSON 題庫。出題工具使用 Python 3 標準函式庫，可在終端機操作，無須安裝 EasyGUI。

## 新增題目

出題工具可以獨立執行。若本機伺服器正在運作，可另開一個終端機，切換到同一目錄。

### 先試寫一題

```bash
python3 scripts/newQuestion.py --test
```

第一次執行會建立 `question/test.json`。再次執行會保留原有題目並繼續編號。**答題頁面仍讀取正式題庫**，測試題不會自動出現在網頁上。

以下範例取自原有題庫，建議只在測試模式輸入。

| 操作 | 輸入 |
| --- | --- |
| 選擇分類 | `MR` 或 `1` |
| 依序輸入 ♠、♥、♦、♣，每門按一次 Enter | `A93`、`K`、`QT932`、`JT86` |
| 輸入一行叫牌，叫品以空格分隔 | `- - 1H P` |
| 結束叫牌 | 單獨輸入 `?` 或留空按 Enter |
| 輸入標準答案 | `1N` |
| 檢查預覽後確認儲存 | `y` |
| 結束出題 | `n` |

確認儲存時直接按 Enter 會取消該題。輸入途中按 Ctrl+C 可退出，已儲存的題目會保留。

### 寫入正式題庫

確認終端機顯示的題庫路徑後，再儲存新題目。

```bash
python3 scripts/newQuestion.py
```

工具會將題目加入 [questions.json](question/questions.json)。重新整理本機答題頁面即可載入更新。新增題目不需要修改 JavaScript。

## 題庫格式

最外層是陣列，每個物件代表一題。下例是測試題庫從空陣列開始，輸入上方範例後的資料。

```json
[
  {
    "index": 1,
    "category": "MR",
    "hand": {
      "S": "A93",
      "H": "K",
      "D": "QT932",
      "C": "JT86"
    },
    "bidding": [
      ["-", "-", "1H", "P"]
    ],
    "answer": "1N"
  }
]
```

- `index` 是不重複的正整數。工具取現有最大題號加一，空題庫從 1 開始。
- `category` 區分大小寫。終端機提供 `MR`、`mR`、`1o1`、`1o1c`、`1N`。
- `hand` 必須包含四門花色，共 13 張，同花色不得重複。缺門填空字串。工具將 10 轉為 T，並依 `AKQJT98765432` 排序。
- `bidding` 是二維陣列。每個內層陣列對應畫面上的一行，`-` 用於開叫前的位置占位。若輪到玩家首先叫牌，填 `[]`。問號由網頁補上。
- `answer` 是單一標準答案。工具將叫品及答案轉成大寫，前端解析時將答案轉成小寫，再與玩家輸入比對。

工具不判斷叫牌順序是否合法、答案是否符合叫牌制度，亦不會比對重複題目。請在預覽時自行確認。

## 維護與測試

| 檔案 | 用途 |
| --- | --- |
| [biddingtest.html](biddingtest.html) 和 [style.css](styles/style.css) | 答題介面與樣式 |
| [script.js](scripts/script.js) | 選單、洗牌、答題與計分 |
| [parse.js](question/parse.js) | 載入 JSON，將手牌與每行叫品轉成既有的 `Question` 格式 |
| [newQuestion.py](scripts/newQuestion.py) | 終端機輸入、預覽與儲存確認 |
| 題庫 API（`question/` 下的 Python 模組） | 驗證、編號、讀寫 JSON |

若要更換輸入介面，可沿用以下兩個公開函式。內部的 `_load_questions(path)` 和 `_save_questions(questions, path)` 由 API 管理。

- `validate_question(category, hand, bidding, answer)` 回傳整理後的字典，不分配題號或寫入檔案。輸入不符規格時拋出 `ValueError`。
- `add_question(category, hand, bidding, answer, *, path=BANK)` 驗證並儲存，回傳包含題號的字典。指定其他題庫時，請先建立內容為 `[]` 的檔案。終端機的 `--test` 會代為建立測試題庫。

### 常見問題

- **找不到 Python 模組**：確認 `scripts/newQuestion.py` 的匯入路徑與檔名一致。`question/question_api.py` 對應 `from question.question_api import BANK, add_question, validate_question`。若檔名為 `question/question.py`，則使用 `from question.question import BANK, add_question, validate_question`。
- **題庫載入失敗**：先開啟 [本機題庫](http://127.0.0.1:8000/question/questions.json) 確認路徑，再執行 `python3 -m json.tool question/questions.json` 檢查 JSON 語法。空白檔案不是有效的 JSON。
- **多人新增題目**：避免同時向同一份檔案寫入。合併分支時若題號重複，保留雙方題目並重新分配重複的題號。

提交前可用 `git status --short` 檢查變更。請排除本機的 `question/test.json` 和 `__pycache__/`。
