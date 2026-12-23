function parseQuestion(data) {
  const hand = `♤${data.hand.S} ♡${data.hand.H} ♢${data.hand.D} ♧${data.hand.C}`;

  const bidding = data.bidding.map(row => row.join(" "));

  bidding.push("?");

  return new Question(
    data.index,
    data.category,
    hand,
    bidding,
    data.answer.trim().toLowerCase()
  );
}

async function loadQuestions(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`題庫讀取失敗：${response.status}`);
  }

  const data = await response.json();

  return data.map(parseQuestion);
}