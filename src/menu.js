import { Fish, Peas, Tart } from "./Dishes.jsx";

export const menu = [
  {
    title: "To start",
    picture: Peas,
    dishes: [
      ["Pea soup", "mint, brown butter, sour cream", 9],
      ["Smoked mackerel", "pickled cucumber, rye crumbs", 12],
      ["Burnt leeks", "hazelnut, soft egg", 10],
    ],
  },
  {
    title: "From the water",
    picture: Fish,
    dishes: [
      ["Whole sea bream", "samphire, lemon, new potatoes", 27],
      ["Mussels in cider", "with a loaf to mop up the rest", 19],
      ["Barley and seaweed", "roasted mushrooms, egg yolk", 18],
    ],
  },
  {
    title: "To finish",
    picture: Tart,
    dishes: [
      ["Lemon tart", "burnt meringue", 9],
      ["Rhubarb and custard", "ginger biscuit", 8],
      ["Three cheeses", "quince, oat crackers", 13],
    ],
  },
];
