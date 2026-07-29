let a = 10;
while (a < 10) {
    console.log(a);
    a++;
}

// let a = 10;
// do {
//     console.log(a);
//     a++;
// } while (a < 10);


let i = 3, count = 0;
do {
  count++;
  console.log("Ans : "+i);
} while (i-- > 0);
console.log(count + " " + i);