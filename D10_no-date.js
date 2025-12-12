/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/

// JS Basics

/* ESERCIZIO A
  Crea una variabile chiamata "sum" e assegnaci il risultato della somma tra i valori 10 e 20.
*/

let sum = 10 + 20;

/* ESERCIZIO B
  Crea una variabile chiamata "random" e assegnaci un numero casuale tra 0 e 20 (deve essere generato dinamicamente a ogni esecuzione).
*/

const random = Math.floor(Math.random() * 21);

/* ESERCIZIO C
  Crea una variabile chiamata "me" e assegnaci un oggetto contenente le seguenti proprietà: name = il tuo nome, surname = il tuo cognome, age = la tua età.
*/

const me = {
  name: "Nicola",
  surname: "Graziani",
  age: 25,
};

/* ESERCIZIO D
  Crea del codice per rimuovere programmaticamente la proprietà "age" dall'oggetto precedentemente creato.
*/

delete me.age;

/* ESERCIZIO E
  Crea del codice per aggiungere programmaticamente all'oggetto precedentemente creato un array chiamato "skills", contenente i linguaggi di programmazione che conosci.
*/

me.skills = ["HTML", "CSS", "JS"];

/* ESERCIZIO F
  Crea un pezzo di codice per aggiungere un nuovo elemento all'array "skills" contenuto nell'oggetto "me".
*/

me.skills.push("python");

/* ESERCIZIO G
  Crea un pezzo di codice per rimuovere programmaticamente l'ultimo elemento dall'array "skills" contenuto nell'oggetto "me".
*/

me.skills.pop();

// Funzioni

/* ESERCIZIO 1
  Crea una funzione chiamata "dice": deve generare un numero casuale tra 1 e 6.
*/

const dice = () => {
  const randomDiceNum = Math.ceil(Math.random() * 6);
  return randomDiceNum;
};

/* ESERCIZIO 2
  Crea una funzione chiamata "whoIsBigger" che riceve due numeri come parametri e ritorna il maggiore dei due.
*/

const whoIsBigger = (n1, n2) => {
  if (n1 === n2) {
    return "equal";
  } else if (n1 > n2) {
    return n1;
  } else {
    return n2;
  }
};

/* ESERCIZIO 3
  Crea una funzione chiamata "splitMe" che riceve una stringa come parametro e ritorna un'array contenente ogni parola della stringa.

  Es.: splitMe("I love coding") => ritorna ["I", "Love", "Coding"]
*/

const splitMe = (string) => {
  const splitString = string.split(" ");
  for (let i = 0; i < splitString.length; i++) {
    let word = splitString[i];
    const firstLetter = word.toUpperCase().slice(0, 1);
    const restOfTheWord = word.slice(1);
    splitString[i] = firstLetter + restOfTheWord;
  }
  return splitString;
};

console.log("Esercizio 3:", splitMe("Ciao mi chiamo Nicola"));

/* ESERCIZIO 4
  Crea una funzione chiamata "deleteOne" che riceve una stringa e un booleano come parametri.
  Se il valore booleano è true la funzione deve ritornare la stringa senza il primo carattere, altrimenti la deve ritornare senza l'ultimo.
*/

const deleteOne = (string, bool) => {
  if (bool === true) {
    return string.slice(1);
  } else {
    return string.slice(0, -1);
  }
};

console.log("Esercizio 4:", deleteOne("Nicola", true));

/* ESERCIZIO 5
  Crea una funzione chiamata "onlyLetters" che riceve una stringa come parametro e la ritorna eliminando tutte le cifre numeriche.

  Es.: onlyLetters("I have 4 dogs") => ritorna "I have dogs"
*/

const onlyLetters = (string) => {
  const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const letters = string.split("");

  for (let i = 0; i < letters.length; i++) {
    const letter = letters[i];
    if (numbers.includes(letter)) {
      letters.splice(i, 1);
    }
  }
  const result = letters.join("");
  return result;
};

console.log("Esercizio 5:", onlyLetters("I have 4 dogs"));

/* ESERCIZIO 6
  Crea una funzione chiamata "isThisAnEmail" che riceve una stringa come parametro e ritorna true se la stringa è un valido indirizzo email.
*/

const isThisAnEmail = (string) => {
  if (string.includes("@" && ".")) {
    return true;
  } else {
    return false;
  }
};

console.log("Esercizio 6:", isThisAnEmail("graziani.nicola2000@gmail.com"));

/* ESERCIZIO 8
  Scrivi una funzione chiamata "rollDice" che riceve un numero come parametro.
  Deve invocare la precedente funzione dice() il numero di volte specificato nel parametro, e deve tornare un oggetto contenente una proprietà "sum":
  il suo valore deve rappresentare il totale di tutti i valori estratti con le invocazioni di dice().
  L'oggetto ritornato deve anche contenere una proprietà "values", contenente un array con tutti i valori estratti dalle invocazioni di dice().

  Example:
  rollDice(3) => ritorna {
      sum: 10
      values: [3, 3, 4]
  }
*/

const rollDice = (n) => {
  const values = [];
  for (let i = 0; i < n; i++) {
    const value = dice();
    values.push(value);
  }
  const sum = values.reduce((acc, curr) => acc + curr);
  const result = {
    sum,
    values,
  };
  return result;
};

// Arrays & Oggetti

// NOTA: l'array "movies" usato in alcuni esercizi è definito alla fine di questo file

const movies = [
  {
    Title: "The Lord of the Rings: The Fellowship of the Ring",
    Year: "2001",
    imdbID: "tt0120737",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg",
  },

  {
    Title: "The Lord of the Rings: The Return of the King",
    Year: "2003",
    imdbID: "tt0167260",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings: The Two Towers",
    Year: "2002",
    imdbID: "tt0167261",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNGE5MzIyNTAtNWFlMC00NDA2LWJiMjItMjc4Yjg1OWM5NzhhXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "Lord of War",
    Year: "2005",
    imdbID: "tt0399295",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTYzZWE3MDAtZjZkMi00MzhlLTlhZDUtNmI2Zjg3OWVlZWI0XkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "Lords of Dogtown",
    Year: "2005",
    imdbID: "tt0355702",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNDBhNGJlOTAtM2ExNi00NmEzLWFmZTQtYTZhYTRlNjJjODhmXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings",
    Year: "1978",
    imdbID: "tt0077869",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BOGMyNWJhZmYtNGQxYi00Y2ZjLWJmNjktNTgzZWJjOTg4YjM3L2ltYWdlXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1990",
    imdbID: "tt0100054",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BOTI2NTQyODk0M15BMl5BanBnXkFtZTcwNTQ3NDk0NA@@._V1_SX300.jpg",
  },
  {
    Title: "The Lords of Salem",
    Year: "2012",
    imdbID: "tt1731697",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjA2NTc5Njc4MV5BMl5BanBnXkFtZTcwNTYzMTcwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Greystoke: The Legend of Tarzan, Lord of the Apes",
    Year: "1984",
    imdbID: "tt0087365",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTM5MzcwOTg4MF5BMl5BanBnXkFtZTgwOTQwMzQxMDE@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1963",
    imdbID: "tt0057261",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BOGEwYTlhMTgtODBlNC00ZjgzLTk1ZmEtNmNkMTEwYTZiM2Y0XkEyXkFqcGdeQXVyMzU4Nzk4MDI@._V1_SX300.jpg",
  },
  {
    Title: "The Avengers",
    Year: "2012",
    imdbID: "tt0848228",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Infinity War",
    Year: "2018",
    imdbID: "tt4154756",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Age of Ultron",
    Year: "2015",
    imdbID: "tt2395427",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTM4OGJmNWMtOTM4Ni00NTE3LTg3MDItZmQxYjc4N2JhNmUxXkEyXkFqcGdeQXVyNTgzMDMzMTg@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Endgame",
    Year: "2019",
    imdbID: "tt4154796",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg",
  },
];
/* ESERCIZIO 11
  Scrivi una funzione chiamata "deleteProp" che riceve un oggetto e una stringa come parametri; deve ritornare l'oggetto fornito dopo aver eliminato
  in esso la proprietà chiamata come la stringa passata come secondo parametro.
*/

const deleteProp = (obj, property) => {
  if (property.toLowerCase() === "title") {
    delete obj.Title;
  } else if (property.toLowerCase() === "year") {
    delete obj.Year;
  } else if (property.toLowerCase() === "imdbID") {
    delete obj.imdbID;
  } else if (property.toLowerCase() === "type") {
    delete obj.Type;
  } else if (property.toLowerCase() === "poster") {
    delete obj.Poster;
  }
  return obj;
};

console.log("Esercizio 11:", deleteProp(movies[3], "poster"));

/* ESERCIZIO 12
  Scrivi una funzione chiamata "newestMovie" che trova il film più recente nell'array "movies" fornito.
*/

const newestMovie = function () {
  let newestMovie1 = movies[0];

  movies.forEach((movie) => {
    if (parseInt(movie.Year) > parseInt(newestMovie1.Year)) {
      newestMovie1 = movie;
    }
  });

  return newestMovie1;
};

console.log("Esercizio 12:", newestMovie());

/* ESERCIZIO 13
  Scrivi una funzione chiamata countMovies che ritorna il numero di film contenuti nell'array "movies" fornito.
*/

const countMovies = () => {
  return movies.length;
};

console.log("Esercizio 13:", countMovies());

/* ESERCIZIO 14
  Scrivi una funzione chiamata "onlyTheYears" che crea un array con solamente gli anni di uscita dei film contenuti nell'array "movies" fornito.
*/

const onlyTheYears = () => {
  const movieYears = [];
  movies.map((movie) => movieYears.push(movie.Year));
  return movieYears;
};

console.log("Esercizio 14:", onlyTheYears());

/* ESERCIZIO 15
  Scrivi una funzione chiamata "onlyInLastMillennium" che ritorna solamente i film prodotto nel millennio scorso contenuti nell'array "movies" fornito.
*/

const onlyInLastMillennium = () => {
  const oldMovies = [];
  movies.forEach((movie) => {
    if (movie.Year < 2000) {
      oldMovies.push(movie);
    }
  });
  return oldMovies;
};

console.log("Esercizio 15:", onlyInLastMillennium());

/* ESERCIZIO 16
  Scrivi una funzione chiamata "sumAllTheYears" che ritorna la somma di tutti gli anni in cui sono stati prodotti i film contenuti nell'array "movies" fornito.
*/

const sumAllTheYears = () => {
  let sumYear = 0;
  movies.forEach((movie) => {
    sumYear += parseInt(movie.Year);
  });
  return sumYear;
};

console.log("Esercizio 16:", sumAllTheYears());

/* ESERCIZIO 17
  Scrivi una funzione chiamata "searchByTitle" che riceve una stringa come parametro e ritorna i film nell'array "movies" fornito che la contengono nel titolo.
*/

function searchByTitle(title) {
  const result = movies.find((movie) => movie.Title === title);
  return result;
}

console.log("Esercizio 17:", searchByTitle("Greystoke: The Legend of Tarzan, Lord of the Apes"));

/* ESERCIZIO 18
  Scrivi una funzione chiamata "searchAndDivide" che riceve una stringa come parametro e ritorna un oggetto contenente due array: "match" e "unmatch".
  "match" deve includere tutti i film dell'array "movies" fornito che contengono la stringa fornita all'interno del proprio titolo, mentre "unmatch" deve includere tutti i rimanenti.
*/

const searchAndDivide = (title) => {
  const match = [];
  const unmatch = [];
  movies.forEach((movie) => {
    if (movie.Title.includes(title)) {
      match.push(movie);
    } else {
      unmatch.push(movie);
    }
  });
  const result = { match, unmatch };
  return result;
};

console.log("Esercizio 18:", searchAndDivide("Lord"));

/* ESERCIZIO 19
  Scrivi una funzione chiamata "removeIndex" che riceve un numero come parametro e ritorna l'array "movies" fornito privo dell'elemento nella posizione ricevuta come parametro.
*/

const removeIndex = (n) => {
  movies.splice(n, 1);
  return movies;
};

console.log("Esercizio 19:", removeIndex(3));

// DOM (nota: gli elementi che selezionerai non si trovano realmente nella pagina)

/* ESERCIZIO 20
  Scrivi una funzione per selezionare l'elemento dotato di id "container" all'interno della pagina.
*/

const container = document.querySelector("#container");
// const container = document.getElementById("container");    versione con getElementById

/* ESERCIZIO 21
  Scrivi una funzione per selezionare ogni tag <td> all'interno della pagina.
*/

const td = document.querySelectorAll("td");

/* ESERCIZIO 22
  Scrivi una funzione che, tramite un ciclo, stampa in console il testo contenuto in ogni tag <td> all'interno della pagina.
*/

const tdText = () => {
  td.forEach((td1) => console.log(td1.innerText));
};

/* ESERCIZIO 23
  Scrivi una funzione per aggiungere un background di colore rosso a ogni link all'interno della pagina.
*/

const link = document.querySelectorAll("a");

const linkRedBackground = () => {
  link.forEach((link1) => (link1.style.backgroundColor = "red"));
};

/* ESERCIZIO 24
  Scrivi una funzione per aggiungere un nuovo elemento alla lista non ordinata con id "myList".
*/

const ul = document.querySelector("#myList");

const addUl = () => {
  const newLi = document.createElement("li");
  newLi.innerText = Math.floor(Math.random() * 1000);
  ul.appendChild(newLi);
};

/* ESERCIZIO 25
  Scrivi una funzione per svuotare la lista non ordinata con id "myList".
*/

const deleteList = () => {
  const li = document.querySelectorAll("#myList li");
  li.forEach((x) => x.remove());
};

/* ESERCIZIO 26
  Scrivi una funzione per aggiungere ad ogni tag <tr> la classe CSS "test"
*/

const addClassTest = () => {
  const tr = document.querySelectorAll("tr");
  tr.forEach((x) => x.classList.add("test"));
};

// [EXTRA] JS Avanzato

/* ESERCIZIO 27
  Crea una funzione chiamata "halfTree" che riceve un numero come parametro e costruisce un mezzo albero di "*" (asterischi) dell'altezza fornita.

  Esempio:
  halfTree(3)

  *
  **
  ***

*/
const body = document.querySelector("body");

const halfTree = (n) => {
  const trunk = [];
  for (let i = 0; i < n; i++) {
    const leaf = "*";
    const treeP = document.createElement("p");
    trunk.push(leaf);
    treeP.innerText = trunk.join("");
    body.appendChild(treeP);
  }
};

/* ESERCIZIO 28
  Crea una funzione chiamata "tree" che riceve un numero come parametro e costruisce un albero di "*" (asterischi) dell'altezza fornita.

  Esempio:
  tree(3)

    *
   ***
  *****

*/

const tree = (n) => {
  const trunk = [];
  let x = n;
  for (let i = 0; i < n; i++) {
    const leaves = "*".repeat(i * 2 + 1);
    const spaces = " ".repeat(n - i - 1);
    const treeP = document.createElement("p");
    treeP.innerText = spaces + leaves + spaces;
    body.appendChild(treeP);
  }
};

//Non funziona, lo lascio per testimoniare che ci ho provato, ma ci ho perso un sacco di tempo

/* ESERCIZIO 29
  Crea una funzione chiamata "isItPrime" che riceve un numero come parametro e ritorna true se il numero fornito è un numero primo.
*/

const isItPrime = (n) => {
  if (n % 2 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 3 && n % 3 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 5 && n % 5 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 7 && n % 7 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 11 && n % 11 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 13 && n % 13 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 17 && n % 17 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 19 && n % 19 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 23 && n % 23 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 29 && n % 29 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 31 && n % 31 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 37 && n % 37 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 41 && n % 41 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 43 && n % 43 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else if (n !== 47 && n % 47 === 0) {
    console.log("Esercizio 29:", n, "Is it Prime?", false);
  } else {
    console.log("Esercizio 29:", n, "Is it Prime?", true);
  }
};

isItPrime(42);
// Questo non sono sicuro al 100% sia matematicamente corretto, e sicuramente non è infito, però mi sembra funzioni...

/* Questo array viene usato per gli esercizi. Non modificarlo. */
