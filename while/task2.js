/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */
console.log('Subtask - 1')

let i = 61;
while(i < 100){
    i++;
    if (i % 2 === 0){
        continue;
    }
    console.log('odd', i)
}
/***

Subtask-2:

Find all the even numbers from 78 to 98.

 */

/*programming hero*/
console.log('Subtask - 2')

let a = 78;
while(a < 98){
    a++;
    if (a % 2 === 1){
        continue;
    }
    console.log('even', a)
}