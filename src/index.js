import { app } from "./components/App";
import "./index.css";

document.addEventListener("DOMContentLoaded", function () {
  const donateApp = app();
  document.body.appendChild(donateApp.$rootElement);
});
