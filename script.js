const quotes = [
    {
        text: "The best way to predict the future is to invent it.",
        author: "Alan Kay"
    },
    {
        text: "Simplicity is the soul of efficiency.",
        author: "Austin Freeman"
    },
    {
        text: "Make it simple, but significant.",
        author: "Don Draper"
    },
    {
        text: "Before software can be reusable it first has to be usable.",
        author: "Ralph Johnson"
    },
    {
        text: "Strive for simplicity in the design and execution of your projects.",
        author: "Unknown"
    }
];


const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const nextBtn = document.getElementById("next-btn");
const copyBtn = document.getElementById("copy-btn");


function generateNewQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];
    
   
    quoteText.textContent = selectedQuote.text;
    quoteAuthor.textContent = `— ${selectedQuote.author}`;
}


function copyQuoteToClipboard() {
    const fullTextToCopy = `"${quoteText.textContent}" ${quoteAuthor.textContent}`;
    
    navigator.clipboard.writeText(fullTextToCopy).then(() => {
        const originalBtnText = copyBtn.textContent;
        copyBtn.textContent = "Copied! ✓";
        copyBtn.style.borderColor = "#22c55e";
        copyBtn.style.color = "#22c55e";
        
        
        setTimeout(() => {
            copyBtn.textContent = originalBtnText;
            copyBtn.style.borderColor = "";
            copyBtn.style.color = "";
        }, 1500);
    });
}


nextBtn.addEventListener("click", generateNewQuote);
copyBtn.addEventListener("click", copyQuoteToClipboard);


window.addEventListener("load", generateNewQuote);
