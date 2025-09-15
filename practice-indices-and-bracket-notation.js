let bookShelf = [
    ['inside out', 'oye primos', 'small potatoes','bluey','veggie tales',
        'shark boy and lava girl'
    ], //shelf1
    ['pride & predjudice', 'tale of two cites','charlette\'s web'] //shelf2
]
console.log(bookShelf[0][0]);
console.log(bookShelf[0][1]);
console.log(bookShelf[0][2]);
console.log(bookShelf[0][3]);
console.log(bookShelf[0][4]);
console.log(bookShelf[0][5]);

console.log(bookShelf[1][0]);
console.log(bookShelf[1][1]);
console.log(bookShelf[1][2]);


let loggingAsIns1 = bookShelf[0][0];
let loggingAsIns2 = bookShelf[0][1];
let loggingAsIns3 = bookShelf[0][2];
let loggingAsIns4 = bookShelf[0][3];
let loggingAsIns5 = bookShelf[0][4];
let loggingAsIns6 = bookShelf[0][5];

let loggingAsIns1b = bookShelf[1][0];
let loggingAsIns2b = bookShelf[1][1];
let loggingAsIns3b = bookShelf[1][2];



console.log(loggingAsIns1);
console.log(loggingAsIns2);
console.log(loggingAsIns3);
console.log(loggingAsIns4);
console.log(loggingAsIns5);
console.log(loggingAsIns6);

console.log(loggingAsIns1b);
console.log(loggingAsIns2b);
console.log(loggingAsIns3b);


for (let i = 0; i < bookShelf[1].length; i++) {
    console.log(bookShelf[1][i]);
}