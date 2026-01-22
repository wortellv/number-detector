
const phoneInput = document.getElementById("phoneInput");
const detectBtn = document.getElementById("detectBtn");
const operatorBlock = document.getElementById("operator");


phoneInput.addEventListener("input", () => {
  const phone = normalizePhone(phoneInput.value);

  if (phone.length === 9) {
    detectBtn.hidden = false;
  } else {
    detectBtn.hidden = true;
    operatorBlock.innerHTML = "";
  }
});


detectBtn.addEventListener("click", () => {
  const phone = normalizePhone(phoneInput.value);
  operatorBlock.innerHTML = detectOperator(phone);
});


function normalizePhone(value) {
  let digits = value.replace(/\D/g, "");

  if (digits.startsWith("996")) {
    digits = digits.slice(3);
  }

  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  return digits;
}


function detectOperator(phone) {
  const code = phone.slice(0, 3);

  const operators = {
    megacom: {
      name: "Megacom",
      codes: ["550", "551", "552", "553", "554", "555", "556", "557", "558", "559", ],
      img: "megakom.jpg"
    },
    beeline: {
      name: "Beeline",
      codes: ["770", "771", "772" , "773", "774", "775", "776", "777", "778", "779"],
      img: "60b44296968421.5eba96346babe.jpg"
    },
    oshka: {
      name: "O!",
      codes: ["700", "701", "702" , "703", "704", "705", "706", "707", "708", "709"],
      img: "O!_mobile_operator_LOGO.jpg"
    }
  };

  for (let operator in operators) {
    if (operators[operator].codes.includes(code)) {
      return `
        <div class="operator-result">
          <div class="logo-box">
            <img src="${operators[operator].img}" alt="${operators[operator].name}">
          </div>
          <p>${operators[operator].name}</p>
        </div>
      `;
    }
  }

  return "<p>Unknown operator</p>";
}
