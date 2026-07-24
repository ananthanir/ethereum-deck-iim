import type { ReactElement } from "react";
import { openingSlides } from "./opening";
import { blockchainSlides } from "./blockchain";
import { ethereumSlides } from "./ethereum";
import { trilemmaSlides } from "./trilemma";
import { abstractionSlides } from "./abstraction";
import { ecosystemSlides } from "./ecosystem";
import { financeSlides } from "./finance";
import { careersSlides } from "./careers";
import { researchSlides } from "./research";
import { kbaSlides } from "./kba";
import { closingSlides } from "./closing";

export const SLIDES: ReactElement[] = [
  ...openingSlides,
  ...blockchainSlides,
  ...ethereumSlides,
  ...trilemmaSlides,
  ...abstractionSlides,
  ...ecosystemSlides,
  ...financeSlides,
  ...careersSlides,
  ...researchSlides,
  ...kbaSlides,
  ...closingSlides,
];
