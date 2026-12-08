class ArrayList {
  constructor() {
    this.arr = new Array(100);
    this.size = 0;
  }

  checkIndex(index) {
    if(index < 0 || index > this.size) {
      throw new Error('bad index');
    }
  }

  getItem(index) {
    this.checkIndex(index);
    return this.arr[index];
  }

  insertItem(index, item) {
    this.checkIndex(index);

    for(let i = this.size; i > index; i--) {
      this.arr[i] = this.arr[i - 1];
    }

    this.arr[index] = item;
    this.size++;
  }

  deleteItem(index) {
    this.checkIndex(index);

    for(let i = index; i < this.size - 1; i++) {
      this.arr[i] = this.arr[i + 1];
    }

    this.size--;
  }

  getSize() {
    console.log(this.size);
  }

  print() {
    process.stdout.write('Arr=[');
    for(let i = 0; i < this.size; i++) {
     process.stdout.write(this.arr[i] + ",") 
    }
    console.log("]");
  }
}

const myList = new ArrayList();
myList.insertItem(0, "Болд");
myList.insertItem(1, 5);
myList.insertItem(2, 10);
myList.print();
// console.log(myList)
myList.insertItem(1, "Баясаа");
myList.insertItem(4, "аяс");
myList.deleteItem(3)
myList.getSize();
myList.print();
