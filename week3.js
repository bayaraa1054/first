function swap(arr, xp, yp) {
    let temp = arr[xp];
    arr[xp] = arr[yp];
    arr[yp] = temp;
}

function printArr(arr) {
    console.log(arr.join(" "));
}

// ---------- COCKTAIL SHAKER SORT ----------
function cocktailShakerSort(arr) {
    let start = 0;
    let end = arr.length - 1;
    let swapped = true;

    while (swapped) {
        swapped = false;

        // Зүүнээс баруун тийш (bubble sort шиг): хамгийн том нь төгсгөлд очно
        for (let i = start; i < end; i++) {
            if (arr[i] > arr[i + 1]) {
                swap(arr, i, i + 1);
                swapped = true;
            }
        }

        // Юу ч солигдоогүй бол эрэмбэлэгдсэн
        if (!swapped) break;

        swapped = false;
        end--; // Хамгийн том элемент байрандаа орсон

        // Баруунаас зүүн тийш: хамгийн жижиг нь эхэнд очно
        for (let i = end - 1; i >= start; i--) {
            if (arr[i] > arr[i + 1]) {
                swap(arr, i, i + 1);
                swapped = true;
            }
        }

        start++; // Хамгийн жижиг элемент байрандаа орсон
    }
}

// ---------- БУСАД ЭРЭМБЭЛЭЛТҮҮД (харьцуулахад) ----------
function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let min_idx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) min_idx = j;
        }
        swap(arr, min_idx, i);
    }
}

function bubbleSort(arr) {
    let swapped;
    for (let i = 0; i < arr.length - 1; i++) {
        swapped = false;
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr, j, j + 1);
                swapped = true;
            }
        }
        if (swapped === false) break;
    }
}

function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
}

function merge(arr, l, m, r) {
    let n1 = m - l + 1;
    let n2 = r - m;
    let L = new Array(n1);
    let R = new Array(n2);
    for (let i = 0; i < n1; i++) L[i] = arr[l + i];
    for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
    let i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

function mergeSortRec(arr, l, r) {
    if (l >= r) return;
    let m = l + Math.floor((r - l) / 2);
    mergeSortRec(arr, l, m);
    mergeSortRec(arr, m + 1, r);
    merge(arr, l, m, r);
}
function mergeSort(arr) { mergeSortRec(arr, 0, arr.length - 1); }

function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j <= high - 1; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr, i, j);
        }
    }
    swap(arr, i + 1, high);
    return i + 1;
}

function quickSortRec(arr, low, high) {
    if (low < high) {
        let pi = partition(arr, low, high);
        quickSortRec(arr, low, pi - 1);
        quickSortRec(arr, pi + 1, high);
    }
}
function quickSort(arr) { quickSortRec(arr, 0, arr.length - 1); }

// ---------- 1. СЛАЙДТАЙ ИЖИЛ ЖИЖИГ ЖИШЭЭ ----------
let arr = [64, 25, 12, 22, 11];

console.time("cocktail");
cocktailShakerSort(arr);
console.timeEnd("cocktail");
printArr(arr); // 11 12 22 25 64

// ---------- 2. ХУГАЦААГ ХАРЬЦУУЛАХ (том массив) ----------
function randomArray(n) {
    return Array.from({ length: n }, () => Math.floor(Math.random() * 100000));
}

function measure(fn, data) {
    const copy = data.slice();      // бүгд ижил өгөгдөл дээр ажиллана
    const t0 = process.hrtime.bigint();
    fn(copy);
    const t1 = process.hrtime.bigint();
    return Number(t1 - t0) / 1e6;   // миллисекунд
}

const algos = {
    "Cocktail shaker": cocktailShakerSort,
    "Selection": selectionSort,
    "Bubble": bubbleSort,
    "Insertion": insertionSort,
    "Merge": mergeSort,
    "Quick": quickSort,
};

for (const n of [1000, 5000, 20000]) {
    const data = randomArray(n);
    console.log(`\nN = ${n}`);
    for (const [name, fn] of Object.entries(algos)) {
        console.log(`  ${name.padEnd(16)} ${measure(fn, data).toFixed(3)} ms`);
    }
}