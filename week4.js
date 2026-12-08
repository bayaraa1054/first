function swap(arr, a, b) {
    let t = arr[a];
    arr[a] = arr[b];
    arr[b] = t;
}

function heapify(arr, N, i) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < N && arr[l] > arr[largest]) largest = l;
    if (r < N && arr[r] > arr[largest]) largest = r;

    if (largest !== i) {
        swap(arr, i, largest);
        heapify(arr, N, largest);
    }
}

function heapSort(arr) {
    let N = arr.length;

    // Max-heap бүтээх
    for (let i = Math.floor(N / 2) - 1; i >= 0; i--) {
        heapify(arr, N, i);
    }

    // Хамгийн том элементийг төгсгөлд нь тавих
    for (let i = N - 1; i > 0; i--) {
        swap(arr, 0, i);
        heapify(arr, i, 0);
    }
}

let arr = [64, 25, 12, 22, 11];
heapSort(arr);
console.log(arr);