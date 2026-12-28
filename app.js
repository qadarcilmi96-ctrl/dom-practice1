// Q1
let title = document.getElementById("mainTitle");
title.innerText = "Welcome to JavaScript DOM";

// Q2
let intro = document.getElementById("introText");
intro.textContent = "Practice DOM manipulation today.";

// Q3
let message = document.getElementById("messageBox");
message.innerHTML = "<strong>Learning JavaScript is fun!</strong>";

// Q4
let link = document.getElementById("learnLink");
link.setAttribute("class", "highlight");

// Q5
let hrefValue = link.href;
document.getElementById("linkText").innerText = hrefValue;

// Q6
let about = document.getElementById("aboutText");
about.style.color = "blue";

// Q7
let notice = document.getElementById("noticeBox");
notice.style.backgroundColor = "lightgreen";

// Q8
let cards = document.getElementsByClassName("card");
for (let i = 0; i < cards.length; i++) {
    cards[i].style.border = "3px dashed black";
}

// Q9
let headings = document.getElementsByTagName("h2");
for (let i = 0; i < headings.length; i++) {
    headings[i].style.fontStyle = "italic";
}

// Q10
let firstSkill = document.querySelector(".skill");
firstSkill.style.color = "red";

// Q11
let skills = document.querySelectorAll(".skill");
for (let i = 0; i < skills.length; i++) {
    skills[i].style.margin = "10px";
}

// Q12
let skillList = document.getElementById("skillList");
let pythonSkill = document.createElement("li");
pythonSkill.innerText = "Python";
skillList.appendChild(pythonSkill);

// Q13
let noteBox = document.getElementById("noteBox");
let oldNote = document.getElementById("oldNote");
noteBox.removeChild(oldNote);

// Q14
let updateBox = document.getElementById("updateBox");
let oldMessage = document.getElementById("oldMessage");
let newMessage = document.createElement("p");
newMessage.innerText = "Registration is now open.";

// Q15
let cssSkill = document.getElementById("cssSkill");
let gitSkill = document.createElement("li");
gitSkill.innerText = "Git";
skillList.insertBefore(gitSkill, cssSkill);

// Q16
let messageHTML = document.getElementById("messageBox").innerHTML;
document.getElementById("linkText").textContent = messageHTML;

// Q17
link.style.textDecoration = "none";

// Q18
let firstParagraph = document.querySelector("p");
firstParagraph.innerText = "Welcome, web developers!";

// Q19
let allCards = document.querySelectorAll("div.card");
for (let i = 0; i < allCards.length; i++) {
    allCards[i].style.backgroundColor = "lightblue";
}

// Q20
let paragraphs = document.getElementsByTagName("p");
for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.margin = "10px";
}

// Q21
let aboutSection = document.getElementById("aboutSection");
let newParagraph = document.createElement("p");
newParagraph.innerText = "We offer beginner-friendly courses.";
aboutSection.appendChild(newParagraph);

// Q22
let jsSkill = document.getElementById("jsSkill");
jsSkill.remove();

// Q23
let firstCard = document.querySelector(".card");
firstCard.remove();

// Q24
let htmlSkill = document.getElementById("htmlSkill");
let webDesignSkill = document.createElement("li");
webDesignSkill.innerText = "Web Design";
skillList.replaceChild(webDesignSkill, htmlSkill);

// Q25
let importantMessage = document.createElement("p");
importantMessage.innerText = "Important update!";
updateBox.insertBefore(importantMessage, oldMessage);

// Q14 - Execute replacement
updateBox.replaceChild(newMessage, oldMessage);