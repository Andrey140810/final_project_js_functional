export function form({ onSubmit }) {
  const state = { amount: "" };
  const $rootElement = document.createElement("form");
  $rootElement.className = "donate-form";

  const $donateLabel = document.createElement("label");
  $donateLabel.className = "donate-form__input-label";
  $donateLabel.textContent = "Введите сумму в $";

  $rootElement.appendChild($donateLabel);

  const $donateInput = document.createElement("input");
  $donateInput.className = "donate-form__donate-input";
  $donateInput.name = "amount";
  $donateInput.type = "number";
  $donateInput.min = "1";
  $donateInput.max = "100";

  $donateLabel.appendChild($donateInput);

  const $donateButton = document.createElement("button");
  $donateButton.className = "donate-form__submit-button";
  $donateButton.type = "submit";
  $donateButton.textContent = "Задонатить";
  $donateButton.disabled = true;

  $rootElement.appendChild($donateButton);

  const isValid = () => {
    const value = state.amount;
    return (
      value !== "" &&
      !isNaN(value) &&
      Number(value) >= 1 &&
      Number(value) <= 100
    );
  };

  const handleInput = () => {
    const value = $donateInput.value;
    state.amount = value;
    if (!isValid()) {
      $donateButton.disabled = true;
    } else {
      $donateButton.disabled = false;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isValid()) {
      const amount = Number(state.amount);
      onSubmit(amount);
      state.amount = "";
      $donateInput.value = "";
    }
  };

  $donateInput.addEventListener("input", handleInput);
  $rootElement.addEventListener("submit", handleSubmit);

  return {
    $rootElement,
  };
}
