// ===== TABLICA OPISÓW =====
const opisy = [
  'length - właściwość odczytująca długość tekstu',
  'Metoda charAt() służy do pobrania znaku na danej pozycji',
  'Metoda charCodeAt() zwraca nam kod ASCII znaku na pozycji podanej w parametrze',
  'Metoda toUpperCase() służy do zamieniania tekstu na duże litery.',
  'Metoda toLowerCase() służy do zamieniania tekstu na małe litery.',
  'Metoda indexOf służy do podawania pozycji szukanego fragmentu w tekście. Jeżeli zwróconą wartością jest -1, to szukanego tekstu nie ma',
  'Metoda lastIndexOf służy do podawania ostatniego wystąpienia szukanego fragmentu w tekście. Jeżeli zwróconą wartością jest -1, to szukanego tekstu nie ma',
  'Metoda substr(start, dlugosc) służy do pobierania kawałka tekstu...',
  'Metoda substring(start, stop) — działa jak substr, ale drugi parametr określa KONIEC zakresu...',
  'Metoda slice(start, stop) — tnie tekst jak substring(), ale nie zamienia argumentów gdy stop < start.',
  'Metoda replace(szukany, zamieniony) zamienia pierwszy napotkany fragment tekstu; obsługuje też regex'
];

// ===================================
// ELEMENTY STRONY
// ===================================
const tekstInput = document.getElementById("tekst");
const paramInput = document.getElementById("parametr");
const wynik = document.getElementById("wynik");
const opis = document.getElementById("opis");

// Pobieranie parametrów
function getParams() {
  let raw = paramInput.value.trim();
  return raw ? raw.split(",") : [];
}

// Czyści wynik i opis
function clearOutput() {
  wynik.innerHTML = "";
  opis.textContent = "";
}

// ===== FUNKCJA FORMATUJĄCA WYŚWIETLANIE WYNIKU =====
function showFormatted(methodName, extraText, result) {
  wynik.innerHTML =
      `<span style="font-size:18px;">${methodName}${extraText}</span><br>` +
      `<strong style="font-size:22px;">${result}</strong>`;
}

// ===================================
// IMPLEMENTACJA METOD
// ===================================

// length
document.getElementById("dlugosc").addEventListener("click", () => {
  clearOutput();
  let res = tekstInput.value.length;
  showFormatted("metoda length(), długość tekstu to: ", "", res);
  opis.textContent = opisy[0];
});

// charAt
document.getElementById("charat").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.charAt(Number(p[0]));
  showFormatted("metoda charAt(), znak z pozycji nr ", `${p[0]} to:`, res);
  opis.textContent = opisy[1];
});

// charCodeAt
document.getElementById("charcode").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.charCodeAt(Number(p[0]));
  showFormatted("metoda charCodeAt(), kod znaku z pozycji nr ", `${p[0]} to:`, res);
  opis.textContent = opisy[2];
});

// toUpperCase
document.getElementById("toUp").addEventListener("click", () => {
  clearOutput();
  let res = tekstInput.value.toUpperCase();
  showFormatted("metoda toUpperCase(), wynik to: ", "", res);
  opis.textContent = opisy[3];
});

// toLowerCase
document.getElementById("toLow").addEventListener("click", () => {
  clearOutput();
  let res = tekstInput.value.toLowerCase();
  showFormatted("metoda toLowerCase(), wynik to: ", "", res);
  opis.textContent = opisy[4];
});

// indexOf
document.getElementById("indeks").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.indexOf(p[0]);
  showFormatted("metoda indexOf(), pierwsza pozycja szukanej frazy ", `"${p[0]}" to:`, res);
  opis.textContent = opisy[5];
});

// lastIndexOf
document.getElementById("lastIndeks").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.lastIndexOf(p[0]);
  showFormatted("metoda lastIndexOf(), ostatnia pozycja szukanej frazy ", `"${p[0]}" to:`, res);
  opis.textContent = opisy[6];
});

// substr
document.getElementById("subst").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.substr(Number(p[0]), Number(p[1]));
  showFormatted("metoda substr(), wybrany fragment tekstu od pozycji nr ", `${p[0]}, długość ${p[1]} to:`, res);
  opis.textContent = opisy[7];
});

// substring
document.getElementById("substr").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.substring(Number(p[0]), Number(p[1]));
  showFormatted("metoda substring(), wybrany fragment tekstu od pozycji nr ",
      `${p[0]},${p[1]} to:`, res);
  opis.textContent = opisy[8];
});

// slice
document.getElementById("slice").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.slice(Number(p[0]), Number(p[1]));
  showFormatted("metoda slice(), wybrany fragment tekstu od pozycji nr ",
      `${p[0]},${p[1]} to:`, res);
  opis.textContent = opisy[9];
});

// replace
document.getElementById("repl").addEventListener("click", () => {
  clearOutput();
  let p = getParams();
  let res = tekstInput.value.replace(p[0], p[1]);
  showFormatted("metoda replace(), zamiana tekstu ",
      `"${p[0]}" na "${p[1]}" daje:`, res);
  opis.textContent = opisy[10];
});
