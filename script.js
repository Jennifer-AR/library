const BASE_STYLE = {
  coverStyle: { family: "'Work Sans', Arial, sans-serif", weight: 700, style: "italic", spacing: "0.01em", titleColor: "#ffffff", authorColor: "#ffffff", subtle: "rgba(255,255,255,0.85)" },
  spineStyle: { family: "'Work Sans', Arial, sans-serif", weight: 700, style: "normal", size: "0.92rem", tracking: "0.04em", titleColor: "#ffffff" }
};

const COLOR_HEX = {
  "Electric Blue": "#2b76ef",
  Sand: "#cdb38d",
  Black: "#050505",
  Sage: "#8d9f7a",
  "Forest Green": "#2f5d42",
  Cream: "#f3f1ea",
  "Blue Gray": "#7f8ea3",
  "Tomato Red": "#d44f3f",
  "Butter Yellow": "#f5d979",
  Charcoal: "#3f3f43",
  Crimson: "#982039",
  Navy: "#203a63",
  Ivory: "#f8f4eb",
  White: "#ffffff",
  "Sky Blue": "#8fc3eb",
  Pink: "#f2c8dc",
  "Sunflower Yellow": "#f2c230",
  "Ice Blue": "#daeaf7",
  Tomato: "#e45a43",
  Wine: "#6f2440",
  Silver: "#b8bac2",
  "Warm Gold": "#c8a250",
  Blue: "#2b76ef",
  Green: "#4f7a57",
  "Pastel Pink": "#f5d1df",
  "Blood Red": "#8f1426",
  "Olive Green": "#7e8b53",
  Red: "#cf2a2a",
  "Soft Pink": "#edc1cf",
  Moss: "#6f7f5d"
};

function buildColorOptions(colorNames) {
  return colorNames.map((name) => ({
    label: name,
    value: name,
    hex: COLOR_HEX[name] || "#777777"
  }));
}

const BOOKS = [
  {
    id: "solito",
    title: "Solito",
    author: "Javier Zamora",
    shelfLabel: "SOLITO",
    spine: "#050505",
    coverImg: "./library-16.png",
    actualCoverImg: "./solito.jpg",
    width: 84,
    height: 322,
    colorNames: ["Cream", "Sand", "Black", "Sage"],
    genreOptions: ["Memoir", "Fiction", "Thriller", "Adventure"],
    descriptionOptions: [
      "A memoir of migration told through the eyes of a child crossing borders mostly alone.",
      "A coming-of-age story about a boy traveling north to reunite with family he barely remembers.",
      "A detailed account of the routes, smugglers, and border crossings that structure one journey north.",
      "A reflective narrative about leaving home, moving through Central America, and learning what the word 'solito' really means."
    ],
    actualColor: "Cream",
    actualGenre: "Memoir",
    actualDescription: "A memoir of migration told through the eyes of a child crossing borders mostly alone."
  },
  {
    id: "in-trees",
    title: "In Trees",
    author: "Robert Moor",
    shelfLabel: "IN TREES",
    spine: "#050505",
    coverImg: "./library-18.png",
    actualCoverImg: "./trees.jpg",
    width: 86,
    height: 338,
    colorNames: ["Forest Green", "Cream", "Blue Gray", "Black"],
    genreOptions: ["Non-Fiction", "Poetry", "Memoir", "Fantasy"],
    descriptionOptions: [
      "A meditative work shaped by observation, environment, and interior reflection.",
      "A study of forests that blends field notes, research, and personal experience in the woods.",
      "A narrative that follows one writer's repeated returns to the same stands of trees over many years.",
      "A reflective book about how living among trees shifts attention, time, and the scale of everyday life."
    ],
    actualColor: "Black",
    actualGenre: "Non-Fiction",
    actualDescription: "A meditative work shaped by observation, environment, and interior reflection."
  },
  {
    id: "kids-wait",
    title: "Kids, Wait Till You Hear This!",
    author: "Liza Minnelli",
    shelfLabel: "KIDS, WAIT TILL YOU HEAR THIS!",
    spine: "#050505",
    coverImg: "./library-13.png",
    actualCoverImg: "./kids.jpg.webp",
    width: 86,
    height: 332,
    colorNames: ["Ivory", "Tomato Red", "Black", "Butter Yellow"],
    genreOptions: ["Non-Fiction", "Essay Collection", "Memoir", "Comedy"],
    descriptionOptions: [
      "A lively nonfiction work built around listening, storytelling, and cultural memory.",
      "A behind-the-scenes account of a life spent on stages, in studios, and around people who perform for a living.",
      "A braided narrative that moves between childhood anecdotes, show-business history, and the voices that shaped them.",
      "A portrait of a performer who uses stories, songs, and recorded moments to keep family and legacy in circulation."
    ],
    actualColor: "Ivory",
    actualGenre: "Non-Fiction",
    actualDescription: "A lively nonfiction work built around listening, storytelling, and cultural memory."
  },
  {
    id: "demon-of-unrest",
    title: "The Demon of Unrest",
    author: "Erik Larson",
    shelfLabel: "THE DEMON OF UNREST",
    spine: "#050505",
    coverImg: "./library-14.png",
    actualCoverImg: "./demon.jpg",
    width: 90,
    height: 366,
    colorNames: ["Charcoal", "Crimson", "Navy", "Ivory"],
    genreOptions: ["History", "Thriller", "Politics", "Horror"],
    descriptionOptions: [
      "A narrative history about the volatile months leading up to the American Civil War.",
      "A close account of the people, letters, and decisions that shaped the tense period before Fort Sumter.",
      "A reconstruction of how rumor, fear, and political calculation pushed the United States toward open conflict.",
      "A work of history that narrows in on a handful of key figures to show how unrest becomes war."
    ],
    actualColor: "Charcoal",
    actualGenre: "History",
    actualDescription: "A narrative history about the volatile months leading up to the American Civil War."
  },
  {
    id: "happy-place",
    title: "Happy Place",
    author: "Emily Henry",
    shelfLabel: "HAPPY PLACE",
    spine: "#050505",
    coverImg: "./library-10.png",
    actualCoverImg: "./happy.jpg",
    width: 86,
    height: 320,
    colorNames: ["White", "Sky Blue", "Pink", "Butter Yellow"],
    genreOptions: ["Romance", "Comedy", "Fiction", "Memoir"],
    descriptionOptions: [
      "A relationship novel about nostalgia, breakups, and pretending things are still okay.",
      "A story about former partners who reunite at a shared vacation spot and agree to act as if nothing has changed.",
      "A narrative that tracks a tight-knit friend group through one last week together in a place that used to feel safe.",
      "A book about the distance between the life two people planned and the version they are actually living."
    ],
    actualColor: "Pink",
    actualGenre: "Romance",
    actualDescription: "A relationship novel about nostalgia, breakups, and pretending things are still okay."
  },
  {
    id: "funny-story",
    title: "Funny Story",
    author: "Emily Henry",
    shelfLabel: "FUNNY STORY",
    spine: "#050505",
    coverImg: "./library-04.png",
    actualCoverImg: "./funny.jpg",
    width: 88,
    height: 350,
    colorNames: ["Sunflower Yellow", "Blue", "Black", "Tomato"],
    genreOptions: ["Romance", "Comedy", "Fiction", "Memoir"],
    descriptionOptions: [
      "An unexpectedly tender romantic comedy about heartbreak, bad timing, and building a new life with the last person you expected.",
      "A story about two people thrown into an awkward living arrangement after a breakup rearranges their plans.",
      "A narrative that follows a woman trying to rebuild her sense of self, career, and home after her future collapses.",
      "A book about how proximity, shared jokes, and old disappointments slowly turn into something else."
    ],
    actualColor: "Blue",
    actualGenre: "Romance",
    actualDescription: "An unexpectedly tender romantic comedy about heartbreak, bad timing, and building a new life with the last person you expected."
  },
  {
    id: "bride",
    title: "Bride",
    author: "Ali Hazelwood",
    shelfLabel: "BRIDE",
    spine: "#050505",
    coverImg: "./library.png",
    actualCoverImg: "./bride.jpg",
    width: 82,
    height: 334,
    colorNames: ["Ivory", "Black", "Wine", "Silver"],
    genreOptions: ["Fantasy", "Romance", "Horror", "Fiction"],
    descriptionOptions: [
      "A romance shaped by gothic tension, supernatural desire, and unease beneath attraction.",
      "A story about a reluctant bride whose arranged bond with a powerful supernatural figure forces her to renegotiate loyalty and power.",
      "A narrative that mixes wedding imagery, blood ties, and uneasy alliances between humans and monsters.",
      "A book about what happens when a longstanding supernatural bargain begins to look less like protection and more like captivity."
    ],
    actualColor: "Black",
    actualGenre: "Fantasy",
    actualDescription: "A romance shaped by gothic tension, supernatural desire, and unease beneath attraction."
  },
  {
    id: "heaven-earth",
    title: "The Heaven & Earth Grocery Store",
    author: "James McBride",
    shelfLabel: "HEAVEN & EARTH GROCERY STORE",
    spine: "#050505",
    coverImg: "./library-05.png",
    actualCoverImg: "./heaven.jpg",
    width: 92,
    height: 390,
    colorNames: ["Warm Gold", "Moss", "Blue", "Green"],
    genreOptions: ["Fiction", "History", "Mystery", "Memoir"],
    descriptionOptions: [
      "A novel about community, secrecy, care, and moral responsibility in a small town.",
      "A story that centers on a neighborhood grocery store and the people whose lives cross inside and around it.",
      "A narrative that braids together race, religion, disability, and the quiet decisions that reveal who is willing to protect whom.",
      "A portrait of a tightly knit community where rumors, debts, and small acts of kindness shape the fate of a child."
    ],
    actualColor: "Moss",
    actualGenre: "Fiction",
    actualDescription: "A novel about community, secrecy, care, and moral responsibility in a small town."
  },
  {
    id: "bunny",
    title: "Bunny",
    author: "Mona Awad",
    shelfLabel: "BUNNY",
    spine: "#050505",
    coverImg: "./library-17.png",
    actualCoverImg: "./bunny.jpg",
    width: 84,
    height: 330,
    colorNames: ["Pink", "Black", "Blood Red", "Ivory"],
    genreOptions: ["Horror", "Fantasy", "Fiction", "Comedy"],
    descriptionOptions: [
      "A dark, surreal campus novel where belonging, performance, and violence blur together.",
      "A story about an MFA student drawn into an exclusive clique whose rituals grow stranger and more unsettling.",
      "A narrative that moves between workshop rooms, manicured lawns, and a dream logic that keeps tipping into horror.",
      "A book about the cost of wanting to be chosen by a group that asks you to keep ignoring what you're actually seeing."
    ],
    actualColor: "Pink",
    actualGenre: "Horror",
    actualDescription: "A dark, surreal campus novel where belonging, performance, and violence blur together."
  },
  {
    id: "crying-in-h-mart",
    title: "Crying in H Mart",
    author: "Michelle Zauner",
    shelfLabel: "CRYING IN H MART",
    spine: "#050505",
    coverImg: "./library-12.png",
    actualCoverImg: "./hmart.jpg",
    width: 92,
    height: 356,
    colorNames: ["Olive Green", "Black", "Red", "Soft Pink"],
    genreOptions: ["Non-Fiction", "Memoir", "Fiction", "Comedy"],
    descriptionOptions: [
      "A memoir about losing her Korean mother to cancer, told through food, grief, and inheritance.",
      "A travel memoir about discovering Korean cuisine across Asia.",
      "A warm story about identity and finding yourself through cooking.",
      "A cultural guide to Korean-American immigrant life and food traditions."
    ],
    actualColor: "Red",
    actualGenre: "Non-Fiction",
    actualDescription: "A memoir about losing her Korean mother to cancer, told through food, grief, and inheritance."
  },
  {
    id: "big-swiss",
    title: "Big Swiss",
    author: "Jen Beagin",
    shelfLabel: "BIG SWISS",
    spine: "#050505",
    coverImg: "./library-15.png",
    actualCoverImg: "./swiss.jpg",
    width: 86,
    height: 326,
    colorNames: ["Sunflower Yellow", "Black", "Moss", "Sky Blue"],
    genreOptions: ["Fiction", "Romance", "Memoir", "Comedy"],
    descriptionOptions: [
      "An offbeat literary novel about obsession, intimacy, and the ethics of listening too closely.",
      "A story about a transcriptionist who becomes fixated on the anonymous client whose therapy sessions she types up.",
      "A narrative that unfolds between a small town, a soundproof booth, and the gap between what people confess and how they live.",
      "A book about the blurred line between professional distance and personal desire when you spend your days hearing other people's secrets."
    ],
    actualColor: "Sunflower Yellow",
    actualGenre: "Fiction",
    actualDescription: "An offbeat literary novel about obsession, intimacy, and the ethics of listening too closely."
  }
].map((book) => ({
  ...BASE_STYLE,
  ...book,
  colorOptions: buildColorOptions(book.colorNames),
  cover: "#050505",
  actualCover: COLOR_HEX[book.actualColor] || "#111111"
}));

const state = {
  selectedBookId: null,
  currentStep: 0,
  liveCoverColor: null,
  answers: { color: null, genre: null, description: null }
};

const page = document.querySelector(".page");
const shelfTrack = document.getElementById("shelfTrack");
const scene = document.getElementById("scene");
const panelHeading = document.getElementById("panelHeading");
const panelIntro = document.getElementById("panelIntro");
const stepPill = document.getElementById("stepPill");
const bookLine = document.getElementById("bookLine");
const selectedTitle = document.getElementById("selectedTitle");
const selectedPrompt = document.getElementById("selectedPrompt");
const selectedAuthor = document.getElementById("selectedAuthor");
const questionColor = document.getElementById("questionColor");
const questionGenre = document.getElementById("questionGenre");
const questionDescription = document.getElementById("questionDescription");
const revealPanel = document.getElementById("revealPanel");
const colorOptions = document.getElementById("colorOptions");
const genreOptions = document.getElementById("genreOptions");
const descriptionOptions = document.getElementById("descriptionOptions");
const colorFeedback = document.getElementById("colorFeedback");
const genreFeedback = document.getElementById("genreFeedback");
const descriptionFeedback = document.getElementById("descriptionFeedback");
const guessedBook = document.getElementById("guessedBook");
const actualBook = document.getElementById("actualBook");
const revealTitle = document.getElementById("revealTitle");
const revealLead = document.getElementById("revealLead");
const guessDescription = document.getElementById("guessDescription");
const actualDescription = document.getElementById("actualDescription");
const resultLine = document.getElementById("resultLine");
const progressEls = [document.getElementById("progress1"), document.getElementById("progress2"), document.getElementById("progress3")];
const aboutOverlay = document.getElementById("aboutOverlay");

function getBook() {
  return BOOKS.find(({ id }) => id === state.selectedBookId);
}

function activeCoverColor(book) {
  return state.liveCoverColor || book.cover;
}

function renderShelf() {
  shelfTrack.innerHTML = "";
  BOOKS.forEach((book) => {
    const button = document.createElement("button");
    button.className = "book";
    button.type = "button";
    button.dataset.bookId = book.id;
    button.style.setProperty("--spine", book.spine);
    button.style.setProperty("--title", book.spineStyle.titleColor || "#fff");
    button.style.setProperty("--height", `${book.height}px`);
    button.style.setProperty("--width", `${book.width}px`);
    button.style.setProperty("--cover", book.cover);
    button.style.setProperty("--open-width", "230px");
    button.setAttribute("aria-label", `Select ${book.title}`);

    const spineLabel = document.createElement("span");
    spineLabel.className = "spine-label";
    spineLabel.textContent = book.shelfLabel;
    spineLabel.style.setProperty("--family", book.spineStyle.family);
    spineLabel.style.setProperty("--weight", book.spineStyle.weight);
    spineLabel.style.setProperty("--style", book.spineStyle.style);
    spineLabel.style.setProperty("--size", book.spineStyle.size);
    spineLabel.style.setProperty("--tracking", book.spineStyle.tracking);

    const spine = document.createElement("div");
    spine.className = "spine";
    spine.appendChild(spineLabel);

    const front = document.createElement("div");
    front.className = "book-front";
    front.appendChild(createCoverArt({
      title: book.title,
      author: book.author,
      subtitle: "imagined cover",
      background: book.cover,
      image: book.coverImg,
      style: {
        family: book.coverStyle.family,
        weight: book.coverStyle.weight,
        style: book.coverStyle.style,
        spacing: book.coverStyle.spacing,
        titleColor: book.coverTitleColor || book.coverStyle.titleColor,
        authorColor: book.coverStyle.authorColor,
        subtle: book.coverStyle.subtle
      }
    }));

    button.append(spine, front);
    button.addEventListener("click", () => selectBook(book.id));
    shelfTrack.appendChild(button);
  });

  syncShelfState();
}

function createCoverArt({ title, author, subtitle, background, style, image }) {
  const art = document.createElement("div");
  art.className = "cover-art";
  art.style.background = background;

  if (image) {
    art.classList.add("has-image");
    const img = document.createElement("img");
    img.src = image;
    img.alt = `${title} cover`;
    img.className = "cover-image";
    img.addEventListener("error", () => art.classList.remove("has-image"));
    art.appendChild(img);
  }

  return art;
}

function selectBook(bookId) {
  state.selectedBookId = bookId;
  state.currentStep = 1;
  state.liveCoverColor = null;
  state.answers = { color: null, genre: null, description: null };
  colorFeedback.textContent = "";
  genreFeedback.textContent = "";
  descriptionFeedback.textContent = "";
  renderPanel();
  syncShelfState();
}

function syncShelfState() {
  const activeId = state.selectedBookId;
  const book = getBook();

  page.classList.toggle("has-selection", Boolean(activeId));
  scene.classList.toggle("has-selection", Boolean(activeId));

  const buttons = Array.from(document.querySelectorAll(".book"));
  buttons.forEach((button) => {
    const isActive = button.dataset.bookId === activeId;
    button.classList.toggle("active", isActive);
    button.classList.toggle("dimmed", Boolean(activeId) && !isActive);
    button.classList.toggle("hidden", Boolean(activeId) && !isActive);

    if (isActive && book) {
      const picked = activeCoverColor(book);
      button.style.setProperty("--cover", picked);
      button.style.setProperty("--spine", picked);
      const art = button.querySelector(".cover-art");
      if (art) art.style.background = picked;
    } else {
      const original = BOOKS.find((b) => b.id === button.dataset.bookId);
      if (original) {
        button.style.setProperty("--spine", original.spine);
        button.style.setProperty("--cover", original.cover);
      }
    }
  });

}

function renderPanel() {
  const book = getBook();
  questionColor.classList.remove("active");
  questionGenre.classList.remove("active");
  questionDescription.classList.remove("active");
  revealPanel.classList.remove("visible");

  progressEls.forEach((el, index) => {
    el.classList.remove("done", "current");
    if (state.currentStep > index + 1) el.classList.add("done");
    if (state.currentStep === index + 1) el.classList.add("current");
  });

  if (!book) {
    panelHeading.textContent = "Choose a spine";
    panelIntro.textContent = "Pick a spine to start the sequence.";
    stepPill.textContent = "Waiting";
    bookLine.hidden = true;
    return;
  }

  bookLine.hidden = false;
  selectedTitle.textContent = book.title;
  selectedPrompt.textContent = "Judge the object before the cover tells you everything.";
  selectedAuthor.textContent = book.author;

  if (state.currentStep === 1) {
    panelHeading.textContent = "Which color feels right?";
    panelIntro.textContent = "Start with the most immediate read: what kind of palette do you imagine this book uses once it opens?";
    stepPill.textContent = "Question 1 of 3";
    questionColor.classList.add("active");
    renderColorOptions(book);
    return;
  }

  if (state.currentStep === 2) {
    panelHeading.textContent = "What kind of book do you think this is?";
    panelIntro.textContent = "Now move from surface to category. What shelf do you place it on?";
    stepPill.textContent = "Question 2 of 3";
    questionGenre.classList.add("active");
    renderGenreOptions(book);
    return;
  }

  if (state.currentStep === 3) {
    panelHeading.textContent = "Which narrative do you assign to it?";
    panelIntro.textContent = "Commit to a full narrative before the book gets to explain itself.";
    stepPill.textContent = "Question 3 of 3";
    questionDescription.classList.add("active");
    renderDescriptionOptions(book);
    return;
  }

  panelHeading.textContent = "The reveal";
  panelIntro.textContent = "Your projection and the actual object side by side.";
  stepPill.textContent = "Complete";
  progressEls.forEach((el) => el.classList.add("done"));
  renderReveal(book);
  revealPanel.classList.add("visible");
}

function renderColorOptions(book) {
  colorOptions.innerHTML = "";
  book.colorOptions.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option color-option";

    const swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.style.background = option.hex;

    const label = document.createElement("span");
    label.className = "color-option-label";
    label.textContent = option.label;

    button.append(swatch, label);
    button.setAttribute("aria-label", option.label);
    button.dataset.optionLabel = option.label;

    button.addEventListener("mouseenter", () => previewColor(book, option.hex));
    button.addEventListener("focus", () => previewColor(book, option.hex));
    button.addEventListener("mouseleave", () => previewColor(book, state.answers.color?.hex || null));
    button.addEventListener("blur", () => previewColor(book, state.answers.color?.hex || null));
    button.addEventListener("click", () => answerColor(book, option));

    colorOptions.appendChild(button);
  });
}

function previewColor(book, hex) {
  state.liveCoverColor = hex;
  syncShelfState();
}

function renderGenreOptions(book) {
  genreOptions.innerHTML = "";
  book.genreOptions.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option;
    button.addEventListener("click", () => answerGenre(book, option));
    genreOptions.appendChild(button);
  });
}

function renderDescriptionOptions(book) {
  descriptionOptions.innerHTML = "";
  book.descriptionOptions.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option;
    button.addEventListener("click", () => answerDescription(book, option));
    descriptionOptions.appendChild(button);
  });
}

function lockOptions(container) {
  Array.from(container.querySelectorAll(".option")).forEach((button) => {
    button.disabled = true;
  });
}


function addContinueButton(container, nextStep) {
  const old = container.querySelector(".continue-button");
  if (old) old.remove();
  const button = document.createElement("button");
  button.type = "button";
  button.className = "continue-button";
  button.textContent = "Continue";
  button.addEventListener("click", () => {
    state.currentStep = nextStep;
    renderPanel();
  });
  container.appendChild(button);
}

function answerColor(book, option) {
  state.answers.color = option;
  state.liveCoverColor = option.hex;
  syncShelfState();

  const isCorrect = option.value === book.actualColor;
  lockOptions(colorOptions);
  Array.from(colorOptions.children).forEach((button) => {
    const label = button.dataset.optionLabel;
    if (label === option.label) button.classList.add(isCorrect ? "correct" : "incorrect");
    if (label === book.actualColor) button.classList.add("correct");
  });

  colorFeedback.textContent = isCorrect
    ? "That instinct lands. The active book now reflects your color pick."
    : "Interesting read. The real cover shifts in a different direction.";

  addContinueButton(questionColor, 2);
}

function answerGenre(book, option) {
  state.answers.genre = option;
  const isCorrect = option === book.actualGenre;
  lockOptions(genreOptions);
  Array.from(genreOptions.children).forEach((button) => {
    const label = button.textContent.trim();
    if (label === option) button.classList.add(isCorrect ? "correct" : "incorrect");
    if (label === book.actualGenre) button.classList.add("correct");
  });
  genreFeedback.textContent = isCorrect ? "Exactly. Your classification matches the book." : `Not quite. It actually lands closer to ${book.actualGenre.toLowerCase()}.`;
  addContinueButton(questionGenre, 3);
}

function answerDescription(book, option) {
  state.answers.description = option;
  const isCorrect = option === book.actualDescription;
  lockOptions(descriptionOptions);
  Array.from(descriptionOptions.children).forEach((button) => {
    const label = button.textContent.trim();
    if (label === option) button.classList.add(isCorrect ? "correct" : "incorrect");
    if (label === book.actualDescription) button.classList.add("correct");
  });
  descriptionFeedback.textContent = isCorrect
    ? "You found it."
    : "The reveal changes the reading. The real description carries a different emotional weight.";
  addContinueButton(questionDescription, 4);
}

function renderReveal(book) {
  revealTitle.textContent = book.title;
  revealLead.textContent = `${book.author} after the spine, the guess, and the reveal.`;

  const guessedColor = state.answers.color?.hex || book.cover;
  guessedBook.innerHTML = "";
  actualBook.innerHTML = "";
  guessedBook.style.background = guessedColor;
  actualBook.style.background = book.actualCover;

  guessedBook.appendChild(createCoverArt({
    title: book.title,
    author: state.answers.genre || "Your genre",
    subtitle: "your version",
    background: guessedColor,
    image: book.coverImg,
    style: {
      family: book.coverStyle.family,
      weight: book.coverStyle.weight,
      style: book.coverStyle.style,
      spacing: book.coverStyle.spacing,
      titleColor: isLight(guessedColor) ? "#101010" : "#f9f5ea",
      authorColor: isLight(guessedColor) ? "#222222" : "#f9f5ea",
      subtle: isLight(guessedColor) ? "rgba(16,16,16,0.58)" : "rgba(249,245,234,0.82)"
    }
  }));

  actualBook.appendChild(createCoverArt({
    title: book.title,
    author: book.author,
    subtitle: book.actualGenre,
    background: book.actualCover,
    image: book.actualCoverImg,
    style: {
      family: book.coverStyle.family,
      weight: book.coverStyle.weight,
      style: book.coverStyle.style,
      spacing: book.coverStyle.spacing,
      titleColor: book.coverStyle.titleColor,
      authorColor: book.coverStyle.authorColor,
      subtle: book.coverStyle.subtle
    }
  }));

  guessDescription.textContent = state.answers.description || "Your imagined description";
  actualDescription.textContent = book.actualDescription;

  const score = [
    state.answers.color?.value === book.actualColor,
    state.answers.genre === book.actualGenre,
    state.answers.description === book.actualDescription
  ].filter(Boolean).length;

  resultLine.textContent = score === 3
    ? "You read the book almost exactly from the spine alone."
    : score === 2
      ? "Two out of three landed."
      : score === 1
        ? "One instinct landed."
        : "None of the guesses matched exactly.";
}

function isLight(hex) {
  const bigint = parseInt(hex.replace("#", ""), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.68;
}

function resetExperience() {
  state.selectedBookId = null;
  state.currentStep = 0;
  state.liveCoverColor = null;
  state.answers = { color: null, genre: null, description: null };
  renderShelf();
  renderPanel();
}

document.getElementById("resetButton").addEventListener("click", resetExperience);
document.getElementById("aboutButton").addEventListener("click", () => {
  aboutOverlay.classList.add("open");
  aboutOverlay.setAttribute("aria-hidden", "false");
});
document.getElementById("closeAbout").addEventListener("click", closeAbout);
aboutOverlay.addEventListener("click", (event) => {
  if (event.target === aboutOverlay) closeAbout();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAbout();
});

function closeAbout() {
  aboutOverlay.classList.remove("open");
  aboutOverlay.setAttribute("aria-hidden", "true");
}

renderShelf();
renderPanel();
