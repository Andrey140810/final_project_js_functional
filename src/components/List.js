export function list() {
  const $rootElement = document.createElement("div");
  $rootElement.className = "donates-container";

  const $donatesTitle = document.createElement("h2");
  $donatesTitle.className = "donates-container__title";
  $donatesTitle.textContent = "Список донатов";

  const $donatesContainer = document.createElement("div");
  $donatesContainer.className = "donates-container__donates";

  $rootElement.appendChild($donatesTitle);
  $rootElement.appendChild($donatesContainer);

  return {
    $rootElement,

    addItem(item) {
      $donatesContainer.appendChild(item.$rootElement);
    },

    updateDonates(donates) {
      $donatesContainer.innerHTML = "";
      donates.forEach((donate) => {
        $donatesContainer.appendChild(donate.element);
      });
    },
  };
}
