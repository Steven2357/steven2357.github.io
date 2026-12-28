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
Q[0] = new Question(1, "MR", "♤A93 ♡K ♢QT932 ♧JT86", ["- - 1H P", "?"], "1n");
Q[1] = new Question(2, "1o1", "♤K65 ♡A54 ♢J6 ♧KJ943", ["1C P 1S P", "?"], "1n");
Q[2] = new Question(3, "1o1", "♤AQ76 ♡Q2 ♢J94 ♧AJ64", ['1C P 1H P', '?'], "1s");
Q[3] = new Question(4, "1o1", "♤A7 ♡AKJ42 ♢K87 ♧KT7", ['1H P 1S P', '?'], "2n");
Q[4] = new Question(5, "1o1", "♤J ♡AJ5 ♢Q9765 ♧A983", ['1D P 1S P', '?'], "2c");
Q[5] = new Question(6, "lead", "♤K2 ♡9754 ♢8753 ♧KT5", ['- 1D P 1S', 'P 3S P 4S', 'AP'], "c5");
Q[6] = new Question(7, "lead", "♤Q965 ♡T764 ♢K765 ♧3", ['- - - 1N', 'P 6N AP'], "h7");
Q[7] = new Question(8, "lead", "♤Q843 ♡J962 ♢72 ♧Q42", ['- - - 1N', 'P 2C P 2H', 'P 4N P 6N', 'AP'], "d7");
Q[8] = new Question(9, "lead", "♤7643 ♡8432 ♢Q75 ♧82", ['- - - 1S', 'P 2H P 2N', 'P 6N AP'], "d5");
Q[9] = new Question(10, "lead", "♤AT92 ♡K732 ♢T9 ♧T92", ['- - - 1N', 'P 4N P 6N', 'AP'], "ct");
Q[10] = new Question(11, "lead", "♤JT96 ♡874 ♢73 ♧T542", ['- - - 2N', 'P 3D P 3H', 'P 4N P 6N','AP'], "sj");
Q[11] = new Question(12, "lead", "♤A ♡AQT95 ♢KQ2 ♧7532", ['- - - 1N', 'P 3N AP'], "ha");
Q[12] = new Question(13, "lead", "♤A32 ♡32 ♢QJT98 ♧432", ['- - - 3N', 'AP'], "sa");
Q[13] = new Question(14, "lead", "♤T9764 ♡T43 ♢QT7 ♧T2", ['- - - 1D', 'P 2C P 2N', 'P 6N AP'], "st");
Q[14] = new Question(15, "lead", "♤A54 ♡6 ♢T98765 ♧764", ['- - 4S 5H', '5S 6H X AP'], "dt");
Q[15] = new Question(16, "lead", "♤752 ♡874 ♢J763 ♧K83", ['- - - 3S', 'P 4S AP'], "c3");
Q[16] = new Question(17, "lead", "♤QT ♡AK5 ♢9853 ♧J842", ['- - - 1N', 'P 2C P 2D', 'P 3N AP'], "ha");
Q[17] = new Question(18, "lead", "♤AQ72 ♡8 ♢A62 ♧QJ643", ['- - - 1C', 'P 1H P 1S', 'P 4S AP'], "cq");
Q[18] = new Question(19, "lead", "♤AT52 ♡86542 ♢95 ♧83", ['- - - 1N', 'P 6N AP'], "h6");
Q[19] = new Question(20, "lead", "♤AQT7 ♡KQ95 ♢QT82 ♧6", ['- - - 1C', 'X AP'], "c6");
Q[20] = new Question(21, "lead", "♤832 ♡QJT72 ♢A875 ♧2", ['- - - 1S', 'P 2S P 4S', 'AP'], "c2");
Q[21] = new Question(22, "lead", "♤86 ♡982 ♢AK73 ♧8542", ['- 1C 1S 2H', 'P 4H AP'], "da");
Q[22] = new Question(23, "lead", "♤J52 ♡AQT8 ♢QJT9 ♧63", ['- - - 1S', 'P 2C P 2H', 'P 2S P 3H', 'P 4S AP'], "s2");
Q[23] = new Question(24, "lead", "♤KJ2 ♡76 ♢98532 ♧JT9", ['- 1C P 1H', 'P 3C P 3H', 'P 4H AP'], "s2");
Q[24] = new Question(25, "lead", "♤85 ♡K52 ♢A853 ♧Q764", ['- - - 1H', 'P 1S P 1N', 'P 3N AP'], "c4");
Q[25] = new Question(26, "lead", "♤T863 ♡J2 ♢AQT8 ♧954", ['- - - 1N', 'P 3N AP'], "s8");
Q[26] = new Question(27, "lead", "♤Q953 ♡64 ♢Q976 ♧KT8", ['- - - 1N', 'P 3N AP'], "s3");
Q[27] = new Question(28, "lead", "♤T97 ♡Q52 ♢T95 ♧8643", ['- - - 1C', 'P 1H P 1N', 'P 2N P 3N', 'AP'], "dt");
Q[28] = new Question(29, "lead", "♤72 ♡JT ♢98643 ♧T873", ['- - - 1N', 'P 2N P 3N', 'AP'], "hj");
Q[29] = new Question(30, "lead", "♤QJ93 ♡742 ♢QJ72 ♧A8", ['- - - 1N', 'P 2C P 2H', 'P 3N AP'], "d2");
Q[30] = new Question(31, "lead", "♤85 ♡QT763 ♢A92 ♧K74", ['- - - 1N', 'P 2C P 2H', 'P 3N AP'], "h6");
Q[31] = new Question(32, "lead", "♤76 ♡872 ♢A54 ♧KJ963", ['- - - 1C', 'P 1S P 2N', 'P 3N AP'], "c6");
Q[32] = new Question(33, "lead", "♤76 ♡KJ963 ♢A54 ♧872", ['- - - 1H', 'P 1S P 1N', 'P 3N AP'], "c7");
Q[33] = new Question(34, "lead", "♤8632 ♡Q74 ♢T3 ♧J982", ['- 1D 1H 2N', 'P 3N AP'], "h4");
Q[34] = new Question(35, "lead", "♤QJT72 ♡95 ♢T984 ♧83", ['- 1H 2C 2N', 'P 3N AP'], "c8");
Q[35] = new Question(36, "lead", "♤JT975 ♡K85 ♢963 ♧74", ['- - 1C 1N', 'P 2N P 3N', 'AP'], "sj");
Q[36] = new Question(37, "lead", "♤764 ♡QJT9 ♢843 ♧952", ['- - - 1N', 'P 2C X 2D', 'P 3N AP'], "c5");
Q[37] = new Question(38, "lead", "♤Q63 ♡QJ7 ♢K952 ♧JT9", ['- - - 1S', 'P 2S P 4S', 'AP'], "cj");
Q[38] = new Question(39, "lead", "♤AJ63 ♡Q95 ♢QT4 ♧J62", ['- - - 1H', 'P 2H AP'], "c2");
Q[39] = new Question(40, "lead", "♤T98 ♡Q84 ♢A752 ♧K73", ['- - - 1S', 'P 2S AP'], "st");
Q[40] = new Question(41, "lead", "♤73 ♡A953 ♢T98 ♧KT62", ['- - - 1S', 'P 2D P 2S', 'P 3S P 4S', 'AP'], "c2");
Q[41] = new Question(42, "lead", "♤A432 ♡KJ976 ♢8 ♧J83", ['- - - 1S', 'P 2S P 4S', 'AP'], "h7");
Q[42] = new Question(43, "lead", "♤A7 ♡J54 ♢JT92 ♧A863", ['- 1C P 1S', 'P 2S P 3C(NAT INV)', 'P 4S AP'], "ca");
Q[43] = new Question(44, "lead", "♤KJ98 ♡A54 ♢752 ♧JT9", ['- - - 1S', 'P 1N P 3H', 'P 4H AP'], "h4");
Q[44] = new Question(45, "lead", "♤843 ♡JT ♢AJ95 ♧KT72", ['- - - 1S', 'P 2S P 3N', 'P 4S AP'], "s3");
Q[45] = new Question(46, "lead", "♤7 ♡KQT ♢T985 ♧96432", ['- - - 1H', 'P 2H P 4H', 'AP'], "dt");
Q[46] = new Question(47, "lead", "♤JT95 ♡A72 ♢8 ♧T8743", ['- - - 1H', 'P 2H P 4H', 'AP'], "d8");
Q[47] = new Question(48, "lead", "♤743 ♡KJ52 ♢84 ♧QT96", ['- - - 1N', 'P 2C P 2S', 'P 4S AP'], "d8");
Q[48] = new Question(49, "lead", "♤T863 ♡J2 ♢AQ98 ♧954", ['- 1C P 2N', 'P 3N AP'], "s8");
Q[49] = new Question(50, "lead", "♤K74 ♡54 ♢T9873 ♧A62", ['- 1C P 1H', 'P 3C P 3H', 'P 4H P 4N', 'P 5D P 6H', 'AP'], "s4");
Q[50] = new Question(51, "lead", "♤Q85 ♡542 ♢Q86 ♧AQJ3", ['- - - 1D', 'P 1S P 2H', 'P 2S P 3H', 'P 4D P 5D', 'AP'], "ca");

//標記用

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

var trashtalk = ["答錯了！", "不要再搞了！"]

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
  if (Qu[x].category=="lead") {
    printLine("你現在要首攻什麼呢？");
  } else {
    printLine("你現在要叫什麼呢？");
  }
  
  
  return;
}

menu();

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
        printLine(`${trashtalk[Math.floor(Math.random() * trashtalk.length)]}答案是${Qu[x].answer.toUpperCase()}`);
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