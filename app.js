let array = [];
let steps = [];
let index = 0;
let playing = false;
let speed = 300;
let algo = "bubble";

const bars = document.getElementById("bars");
const stepText = document.getElementById("stepText");

document.getElementById("speed").oninput = (e) => {
  speed = e.target.value;
};

// INIT
function initArray(n = 20) {
  array = Array.from({ length: n }, () => Math.floor(Math.random() * 100));
  render(array);
}
initArray();

// RENDER
function render(arr, highlight = {}) {
  bars.innerHTML = "";

  arr.forEach((val, i) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = Math.max(val * 2, 10) + "px";

    if (highlight.compare?.includes(i)) bar.classList.add("compare");
    if (highlight.swap?.includes(i)) bar.classList.add("swap");
    if (highlight.sorted?.includes(i)) bar.classList.add("sorted");

    bars.appendChild(bar);
  });
}

// SNAPSHOT
function snapshot(arr, text, highlight = {}) {
  steps.push({
    arr: [...arr],
    text,
    highlight
  });
}

/* ================= BUBBLE ================= */
function bubbleSort(arr) {
  let a = [...arr];
  steps = [];

  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      snapshot(a, `Comparing ${j} & ${j+1}`, { compare: [j, j+1] });

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        snapshot(a, `Swapping`, { swap: [j, j+1] });
      }
    }
  }
}

/* ================= SELECTION ================= */
function selectionSort(arr) {
  let a = [...arr];
  steps = [];

  for (let i = 0; i < a.length; i++) {
    let min = i;

    for (let j = i + 1; j < a.length; j++) {
      snapshot(a, `Checking`, { compare: [min, j] });
      if (a[j] < a[min]) min = j;
    }

    [a[i], a[min]] = [a[min], a[i]];
    snapshot(a, `Swap`, { swap: [i, min] });
  }
}

/* ================= INSERTION ================= */
function insertionSort(arr) {
  let a = [...arr];
  steps = [];

  for (let i = 1; i < a.length; i++) {
    let key = a[i];
    let j = i - 1;

    while (j >= 0 && a[j] > key) {
      snapshot(a, "Shift", { compare: [j, j+1] });
      a[j + 1] = a[j];
      j--;
    }

    a[j + 1] = key;
    snapshot(a, "Insert");
  }
}

/* ================= QUICK SORT ================= */
function quickSort(arr) {
  let a = [...arr];
  steps = [];

  function qs(l, r) {
    if (l < r) {
      let p = partition(a, l, r);
      qs(l, p - 1);
      qs(p + 1, r);
    }
  }

  function partition(a, l, r) {
    let pivot = a[r];
    let i = l - 1;

    for (let j = l; j < r; j++) {
      snapshot(a, "Compare pivot", { compare: [j, r] });

      if (a[j] < pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        snapshot(a, "Swap", { swap: [i, j] });
      }
    }

    [a[i+1], a[r]] = [a[r], a[i+1]];
    snapshot(a, "Pivot placed", { swap: [i+1, r] });

    return i + 1;
  }

  qs(0, a.length - 1);
}

/* ================= MERGE SORT ================= */
function mergeSort(arr) {
  let a = [...arr];
  steps = [];

  function merge(l, m, r) {
    let left = a.slice(l, m+1);
    let right = a.slice(m+1, r+1);

    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
      snapshot(a, "Merge compare");

      if (left[i] <= right[j]) {
        a[k++] = left[i++];
      } else {
        a[k++] = right[j++];
      }
    }

    while (i < left.length) a[k++] = left[i++];
    while (j < right.length) a[k++] = right[j++];
  }

  function ms(l, r) {
    if (l >= r) return;
    let m = Math.floor((l+r)/2);
    ms(l, m);
    ms(m+1, r);
    merge(l, m, r);
  }

  ms(0, a.length - 1);
}

/* ================= CONTROL ================= */
function setAlgo(type) {
  algo = type;
  reset();
}

function generateSteps() {
  if (algo === "bubble") bubbleSort(array);
  if (algo === "selection") selectionSort(array);
  if (algo === "insertion") insertionSort(array);
  if (algo === "quick") quickSort(array);
  if (algo === "merge") mergeSort(array);
}

/* ================= PLAY ================= */
function showStep(i) {
  let s = steps[i];
  if (!s) return;
  render(s.arr, s.highlight);
  stepText.innerText = s.text;
}

function start() {
  if (steps.length === 0) generateSteps();
  playing = true;
  play();
}

function play() {
  if (!playing || index >= steps.length) return;

  showStep(index++);
  setTimeout(play, speed);
}

function pause() {
  playing = false;
}

function nextStep() {
  if (index < steps.length) showStep(index++);
}

function prevStep() {
  if (index > 0) showStep(--index);
}

function reset() {
  index = 0;
  steps = [];
  playing = false;
  render(array);
  stepText.innerText = "-";
}

/* INPUT */
function applyArray() {
  array = document.getElementById("inputArray").value.split(",").map(Number);
  reset();
  render(array);
}

function randomArray() {
  initArray();
  reset();
}