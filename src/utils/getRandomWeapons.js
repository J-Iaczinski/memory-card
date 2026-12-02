import { shuffleArray } from "./shuflecard";

export const getRandomWeapons = (weapons, number) => {
  return shuffleArray(weapons)
    .slice(0, number)
    .map((item) => ({
      ...item,
      isClicked: false,
    }));
};
