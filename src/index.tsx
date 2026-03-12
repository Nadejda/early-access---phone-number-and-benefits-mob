import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PhoneNumberAnd } from "./screens/PhoneNumberAnd";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <PhoneNumberAnd />
  </StrictMode>,
);
