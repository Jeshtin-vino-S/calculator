const btn = document.querySelectorAll("button");
const input = document.querySelector("#result");

for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", () => {
    const btnVal = btn[i].textContent;

    if (btnVal === "C") {
      clearResult();
    } else if (btnVal === "=") {
      calculateResult();
    } else {
      appendValue(btnVal);
    }
  });
}

// clear result //
const clearResult = () => {
  input.value = "";
};

// calculate result //
const calculateResult = () => {
  input.value = eval(input.value);
};
// append value //
const appendValue = (btnVal) => {
  input.value = input.value + btnVal;
};
