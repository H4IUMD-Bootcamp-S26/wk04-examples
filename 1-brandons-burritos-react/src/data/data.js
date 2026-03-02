const reviews = [
  {
    id: 234,
    name: "Eric Wang",
    starCount: 5,
    experience: "Dine in  |  Dinner  |  $1-10",
    isoTime: "2025-04-15T09:42:22",
    explanation:
      "Best burrito I've ever had, definitely a must-try staple of College Park. Amazing service and atmosphere as well.",
  },
  {
    name: "Brianna S",
    starCount: 1,
    experience: "Delivery  |  Dinner  |  $1-10",
    isoTime: "2025-05-16T17:31:01",
    explanation: "They didn't deliver my food.",
  },
  {
    id: 438,
    name: "Adin",
    starCount: 5,
    experience: "N/A",
    isoTime: "2025-05-28T12:40:31",
    explanation:
      "Oh my goodness, Brandon’s burritos is one of the greatest dining experiences I have had in my life, highly recommend.",
  },
  {
    id: 492,
    name: "Caleb Becker-Schwartz",
    starCount: 5,
    experience: "Dine in  |  Dinner  |  $1-10",
    isoTime: "2025-06-30T13:32:12",
    explanation:
      "This is my second time at Brandon’s Burritos and each visit has been better than the last. The service is personalized, the food impeccable, and the water pristine. Without a doubt, the finest dining in all of college park. 100% would recommend anyone passing through takes this incredible opportunity for such a culinary experience.",
  },
];

// Ingredients information
const ingredients = [
  {
    id: 576,
    label: "Tortilla",
    choices: ["Corn Tortilla", "Flour Tortilla", "Blue Corn Tortilla"],
  },
  {
    id: 580,
    label: "Base",
    choices: ["White Rice", "Brown Rice", "Black Beans"],
  },
  {
    id: 512,
    label: "Protein",
    choices: ["Beef", "Chicken", "Carnitas"],
  },
  {
    id: 111,
    label: "Toppings",
    choices: ["Cheese", "Jalapeños", "Fajita Veggies"],
  },
  {
    id: 221,
    label: "Sauces",
    choices: ["Salsa", "Jalapeño Sauce", "Habanero Sauce"],
  },
  {
    id: 842,
    label: "Funky Extras",
    choices: ["Chocolate", "Fruity Pebbles", "Marshmallows"],
  },
];

export { reviews, ingredients };