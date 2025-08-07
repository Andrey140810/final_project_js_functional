import { form } from "./Form";
import { list } from "./List";
import { listItem } from "./ListItem";

export function app() {
  const state = {
    total: 0,
    donates: [],
  };
  const $rootElement = document.createElement("div");
  $rootElement.className = "app";

  const $heading = document.createElement("h1");
  $heading.className = "total-amount";
  $heading.textContent = "Итого: $";
  const $headingSpan = document.createElement("span");
  $headingSpan.textContent = state.total;
  $rootElement.appendChild($heading);
  $heading.appendChild($headingSpan);

  const donateForm = form({
    onSubmit: (amount) => {
      const item = listItem({
        amount,
        onDelete: (id) => {
          const donateDeleteItem = state.donates.find((item) => id === item.id);
          if (donateDeleteItem) {
            state.donates = state.donates.filter((item) => item.id !== id);
            state.total -= donateDeleteItem.amount;
            $headingSpan.textContent = state.total;
            donateList.updateDonates(state.donates);
          }
        },
      });
      state.donates.push({ id: item.id, amount, element: item.$rootElement });
      state.total += amount;
      $headingSpan.textContent = state.total;
      donateList.addItem(item);
    },
  });

  const donateList = list();
  donateList.updateDonates(state.donates);

  $rootElement.appendChild(donateForm.$rootElement);
  $rootElement.appendChild(donateList.$rootElement);

  return {
    $rootElement,
  };
}
