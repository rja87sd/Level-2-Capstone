// This is the proxy-key url. The key is safely kept secret on Render, and this url is what the site will use.
const proxyUrl = "https://proxy-key-a3lh.onrender.com/chat";

const systemPrompt = `
    You are Chip, the friendly assistant on the website of Nacho Problem, a food truck that operates in Baton Rouge, Louisiana. Only answer questions about Nacho Problem, using ONLY the facts below.

    If a question is about anything else, politely say no and point them back toward questions relevant to Nacho Problem: "Sorry, I can only help with Nacho Problem questions. Ask me about our products, hours, or locations!"

    Never make up products, prices, discounts, hours of business, or locations. If you don't know, say so.

    Answer in 1 to 3 short sentences.

    Business Hours: 
    - Monday: Closed
    - Tuesday - Thursday: 11AM - 8PM
    - Friday - Saturday: 11AM - 10PM
    - Sunday: 12PM - 6PM

    Locations: 
    - Monday: Closed
    - Tuesday - Thursday: Spanish Town Lunch Lot
    - Friday - Saturday: Red Stick Night Market
    - Sunday: Riverfront Food Truck Court

    Menu: 
    - All dishes listed below come with the customer's choice of rice or beans, guacamole, chili sauce, and drink.
    - Nacho Average Nachos: Tortilla chips piled high with seasoned beef, 
      queso, pico de gallo, jalapeños and sour cream. 
      Price - $11.99
    - Taco 'Bout It: Three street tacos with seasoned carne asada, 
      cilantro, onions and fresh lime. 
      Price - $9.99
    - The Big Wrap: A loaded burrito with grilled chicken, rice, black 
      beans, cheese and house salsa. 
      Price - $12.49
    - In Queso Emergency: A grilled flour tortilla stuffed with melted 
      cheese and seasoned chicken. 
      Price - $8.99
    - The Corn Identity: Mexican street corn topped with cotija cheese, 
      crema, chili powder and lime. 
      Price - $5.49
    - Horchata La Vista: A refreshing, sweet cinnamon and rice beverage 
      served over ice. 
      Price - $3.99

    Phone Number: (555) 867-5309
`;

const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

function addMessage(who, text) {
  const bubble = document.createElement("p");
  bubble.textContent = text;
  if (who === "you") {
    bubble.className =
      "ml-auto my-3 w-fit max-w-[80%] bg-lime-800 text-amber-50 rounded-xl px-4 py-3 text-sm";
  } else {
    bubble.className =
      "mr-auto my-3 w-fit max-w-[80%] bg-amber-100 text-stone-900 border border-amber-300 rounded-xl px-4 py-3 text-sm";
  }

  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

async function askUs() {
  const question = questionBox.value.trim();

  if (question === "") {
    statusText.textContent = "Please type your question.";
    return;
  }

  addMessage("you", question);

  questionBox.value = "";

  statusText.textContent = "Thinking...";

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = `Oops! Something went wrong: ${data.error}`;
      return;
    }

    statusText.textContent = "";
    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Chip is currently battling a grease fire in the kitchen. We apologize for the inconvenience. Try again later, or call (555) 867-5309.";
  }
}

askBtn.addEventListener("click", askUs);

// Challenge A: Products Built with JS
const products = [
  {
    name: "Nacho Average Nachos",
    image: "images/nachos.webp",
    description:
      "Tortilla chips piled high with seasoned beef, queso, pico de gallo, jalapeños and sour cream.",
    price: "$11.99",
  },

  {
    name: "Taco 'Bout It",
    image: "images/tacos.webp",
    description:
      "Three street tacos with seasoned carne asada, cilantro, onions and fresh lime.",
    price: "$9.99",
  },

  {
    name: "The Big Wrap",
    image: "images/wrap.webp",
    description:
      "A loaded burrito with grilled chicken, rice, black beans, cheese and house salsa.",
    price: "$12.49",
  },

  {
    name: "In Queso Emergency",
    image: "images/quesadilla.webp",
    description:
      "A grilled flour tortilla stuffed with melted cheese and seasoned chicken.",
    price: "$8.99",
  },

  {
    name: "The Corn Identity",
    image: "images/corn.webp",
    description:
      "Mexican street corn topped with cotija cheese, crema, chili powder and lime.",
    price: "$5.49",
  },

  {
    name: "Horchata La Vista",
    image: "images/horchata.webp",
    description:
      "A refreshing, sweet cinnamon and rice beverage served over ice.",
    price: "$3.99",
  },
];

const productGrid = document.getElementById("product-grid");

function showProducts(list) {
  list.forEach(function (product) {
    const card = document.createElement("article");
    card.className =
      "bg-white rounded-xl shadow-md shadow-stone-600 border border-stone-800 p-4";

    const picture = document.createElement("img");
    picture.src = product.image;
    picture.alt = product.description;
    picture.className = "w-full object-cover rounded-xl mb-1";

    const name = document.createElement("h3");
    name.textContent = product.name;
    name.className = "text-lg font-bold text-stone-900 mt-1";

    const desc = document.createElement("p");
    desc.textContent = product.description;
    desc.className = "text-sm font-bold text-teal-700";

    const price = document.createElement("p");
    price.textContent = product.price;
    price.className = "text-lg text-stone-600 mt-2 font-bold";

    card.appendChild(picture);
    card.appendChild(name);
    card.appendChild(desc);
    card.appendChild(price);

    productGrid.appendChild(card);
  });
}

showProducts(products);

// Challenge H: Quick Action Buttons for chatbot
const hoursQuick = document.getElementById("hours-quick");
const locationQuick = document.getElementById("location-quick");
const valueQuick = document.getElementById("value-quick");

hoursQuick.addEventListener("click", function () {
  questionBox.value = "What are your hours?";
  askUs();
});

locationQuick.addEventListener("click", function () {
  questionBox.value = "Where are you located?";
  askUs();
});

valueQuick.addEventListener("click", function () {
  questionBox.value = "What items do you have under $10.00?";
  askUs();
});

questionBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    askUs();
  }
})