var version = "1.01";
class Question {
  constructor(index, category, hand, bidding, answer) {
    this.index = index;
    this.category = category;
    this.hand = hand;
    this.bidding = bidding;
    this.answer = answer;
  }
}
var Q = [];

//標記用5

var Qu = [];

var x = 0;
var combo = 0;
var maxcombo = 0;
var correct = 0;
var wrong = 0;

const historyDiv = document.getElementById('history');
const cmdInput = document.getElementById('cmd-input');
var gs = 0;
document.body.addEventListener('click', () => cmdInput.focus());

//輸出
function printLine(text, className = '') {
  const div = document.createElement('div');
  div.className = 'line ' + className;
  div.textContent = text;
  historyDiv.appendChild(div);
  window.scrollTo(0, document.body.scrollHeight);
}

//回首頁
function menu() {
  gs = 0;
  printLine("叫牌答題亡 v"+version);
  printLine("請選擇模式！");
  printLine("1：練習模式");
}

//印出題目
function printQuestion() {
  printLine("目前連擊數：" + String(combo));
  printLine("你的手牌為 " + Qu[x].hand);
  printLine("叫牌過程為");
  for (i = 0; i < Qu[x].bidding.length; i = i + 1) {
    printLine(Qu[x].bidding[i]);
  }
  printLine("你現在要叫什麼呢？");
  return;
}

async function init() {
  cmdInput.disabled = true;

  try {
    Q = await loadQuestions("./question/questions.json");

    cmdInput.disabled = false;
    cmdInput.focus();
    menu();
  } catch (error) {
    printLine("題庫載入失敗");
    console.error(error);
  }
}

init();

cmdInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const ip = cmdInput.value.trim();
    if (!ip) return;

    //顯示使用者剛才輸入的指令
    printLine(`You > ${ip}`);
    cmdInput.value = '';
    const cmd = ip.toLowerCase();

    //選題目
    if (gs == 0) {
      if (cmd == "1") {
        gs = 1;
        printLine("想做些什麼題目呢？");
        printLine("1:全部");
        printLine("0:上一頁");
        return;
      }
      else {
        printLine("你輸入了我看不懂的東西 (#`Д´)ﾉ");
        return;
      }
    }

    //進入答題亡
    if (gs == 1) {
      if (cmd == "0") {
        menu();
        return
      }
      else if (cmd == "1") {
        gs = 2;
        Qu = [... Q];
        for(i = Qu.length - 1; i > 0; i = i - 1) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = Qu[i];
          Qu[i] = Qu[j];
          Qu[j] = tmp;
        }
        x = 0;
        combo = 0;
        maxcombo = 0;
        correct = 0;
        wrong = 0;
        printLine("無王請填N，PASS請填P，賭倍請填X，再賭倍請填XX，大小寫均可，輸入0可退出答題");
        printQuestion();
        return;
      }
      else {
        printLine("你輸入了我看不懂的東西 (#`Д´)ﾉ");
        return;
      }
    }
    
    //答題中
    if (gs==2) {
      if (cmd == "0") {
        printLine("已退出答題")
        menu();
        return;
      }

      if (cmd == Qu[x].answer) {
        printLine("答對了！");
        combo = combo + 1;
        correct = correct + 1;
      }
      else {
        printLine("答錯了！");
        combo = 0;
        wrong = wrong + 1;
      }
      maxcombo = Math.max(maxcombo, combo);

      x = x + 1;
      if (x == Qu.length) {
        printLine(`你已經做完所有題目！當前連擊數為${combo}，最大連擊數為${maxcombo}，你在${x}題中共答對${correct}題，答錯${wrong}題。`);
        menu();
        return;
      }
      else {
        printQuestion();
        return;
      }
    }   
  }
});