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
      "ml-auto w-fit max-w-[80%] bg-teal-600 text-white rounded-lg px-3 py-2 text-sm";
  } else {
    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-stone-200 text-stone-600 rounded-lg px-3 py-2 text-sm";
  }

  messages.appendChild(bubble);
}

async function askUs() {
  const question = questionBox.value.trim();

  if (question === "") {
    statusText.textContent = "Please type your question.";
    return;
  }

  addMessage("you", question);

  questionBox.textContent = "";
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
      statusText.textContent = `Oops! Something went wrong: ${response.error}`;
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
