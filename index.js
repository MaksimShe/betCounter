// index.js
const form = document.querySelector(".calculator");
const betInput = document.querySelector(".input_number");
const coefInput = document.querySelector(".coefficient");
const operatorSelect = document.querySelector(".operator_select");
const history = document.querySelector(".history");
const clearBtn = document.querySelector(".clear_history");

const optionsType = [
  'Please select type of bet',
  'Slots',
  'Poker',
  'Sport',
  'Other',
];

optionsType.forEach((option, i) => {
  const optionElement = document.createElement("option");
  optionElement.textContent = option;
  optionElement.value = String(i);
  operatorSelect.append(optionElement);
});

let saveHistoryOfBets = JSON.parse(localStorage.getItem("betsHistory")) || [];
renderHistory();

clearBtn.addEventListener("click", () => {
  saveHistoryOfBets = [];
  localStorage.removeItem("betsHistory");
  history.replaceChildren();
  clearBtn.setAttribute("hidden", "hidden");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const bet = Number(betInput.value);
  const coef = Number(coefInput.value);
  const operatorIndex = +operatorSelect.value;
  const operator = optionsType[operatorIndex];

  if (!bet) {
    alert("Enter a bet");
    return;
  }
  if (!coef) {
    alert("Enter a coefficient");
    return;
  }
  if (operatorIndex === 0) {
    alert("Please select a bet type.");
    return;
  }

  const youCanWin = (bet * coef).toFixed(2);
  const allFields = `Bet: ${bet}, Coef: ${coef}, Type: ${operator}, You can win: ${youCanWin}`;

  if (saveHistoryOfBets.length >= 5) {
    saveHistoryOfBets.shift();
  }

  saveHistoryOfBets.push(allFields);

  localStorage.setItem("betsHistory", JSON.stringify(saveHistoryOfBets));

  renderHistory();

  betInput.value = "";
  coefInput.value = "";
  operatorSelect.value = "0";

  console.log(saveHistoryOfBets);

  if (saveHistoryOfBets.length >= 1) {
    clearBtn.removeAttribute("hidden");
  }
});

function renderHistory() {
  history.replaceChildren();

  saveHistoryOfBets.forEach(historyBet => {
    console.log(historyBet);
    const div = document.createElement("div");
    historyBet.split(',').forEach(element => {
      const spanFieldOfBet = document.createElement("span");
      spanFieldOfBet.innerText = String(element);
      div.appendChild(spanFieldOfBet);
      console.log(element);
    })
    history.append(div);
  });
}
