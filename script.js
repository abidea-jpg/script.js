// Verilmiş n - ədədinin 3-ə və 7-ə bölünüb-bölünməməsini tapın.

// let n = 21; 

// if (n % 3 === 0 && n % 7 === 0) {
//     console.log("n həm 3-ə, həm də 7-ə bölünür");
// } else {
//     console.log("n 3-ə və 7-ə tam bölünmür");
// }

// Verilmis n ve m (n<m) ededleri arasindaki tek ededlerin sayini tapin.

// let n = 5;
// let m = 17;
// let count = 0;

// for (let i = n; i <= m; i++) {
//   if (i % 2 !== 0) {
//     count++;
//   }
// }

console.log("Tek ededlerin sayi:", count);
 
// Verilmis n ve m (n<m) ededleri arasindaki tek ededlerin cemini tapin.

// let n = 6;
// let m = 13;
// let count = 0;

// for (let i = n; i <= m; i++) {
//   if (i % 2 !== 0) {
//     count++;
//   }
// }

// console.log("Tek ededlerin sayi:", count);

// Verilmis n tam ededinin sade ve ya murekkeb oldugunu tapin.

// let n = Number(prompt("n ededini daxil et:"));
// let sade = true;

// if (n <= 1) {
//   console.log("Bu eded ne sade ne de murekkebdir");
// } else {
//   for (let i = 2; i < n; i++) {
//     if (n % i === 0) {
//       sade = false;
//       break;
//     }
//   }

//   if (sade) {
//     console.log("Sadə ədəddir");
//   } else {
//     console.log("Mürəkkəb ədəddir");
//   }
// }

// Verilmish arrayin icindeki cut ededlerin cemini tapin.

// let arr = [3, 6, 8, 11, 20, 7, 2];
// let sum = 0;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) {
//     sum += arr[i];
//   }
// }

// console.log("Cüt ədədlərin cəmi:", sum);

// Her hansisa number elementleri olan arayin icindeki cut ededlerin kvadratlarinin cemini hesablayan bir function yazin.

// function sumOfEvenSquares(arr) {
//   let sum = 0;
//   for (let num of arr) {
//     if (num % 2 === 0) {
//       sum += num * num;
//     }
//   }
//   return sum;
// }

// Elə bir funksiya yazın ki 2 parametr qəbul eləsin - hər 2 parametrin rəqəm olub-olmamağını yoxlamalısınız - əgər hər 2si də rəqəmdirsə yazdığınız funksiya həmin 2 rəqəm arasındakı ədədlərin cəmini return etməlidir (misal üçün parametrlər 10 və 15dirsə 10,11,12,13,14,15 cəmini qaytarmalıdır)

// function sumBetween(a, b) {
//   if (typeof a !== "number" || typeof b !== "number") {
//     return "Xəta: hər iki parametr rəqəm olmalıdır!";
//   }

//   if (a > b) {
//     let temp = a;
//     a = b;
//     b = temp;
//   }

//   let sum = 0;
//   for (let i = a; i <= b; i++) {
//     sum += i;
//   }

//   return sum;
// }

