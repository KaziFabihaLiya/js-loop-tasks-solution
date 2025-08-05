
console.log('SubTask - 1')
/***

Subtask-1:

Display sum of all the odd numbers from 91 to 129.

 */
// let sum = 0;
// for(let i = 91; i <= 129 ;i++){
//     if (i % 2 != 0){
//         console.log('sum', sum);
//         console.log(i)
//         sum=sum+i;
//     }
// }
let sum = 0;
let i = 91;
while(i <= 129){
    if (i % 2 != 0){
        console.log(i)
        sum=sum+i;
        console.log('sum', sum);
    }
    i++;
}
console.log('SubTask - 2')
/***

Subtask-2:

Display sum of all the even numbers from 51 to 85.

 */

/*programming hero*/

let evenSum = 0;
let a = 51;
while ( a <= 85){
    if (a % 2 == 0){
        console.log(a)
        evenSum=evenSum+a;
        console.log('Even sum', evenSum);
        
    }
    a++;
}