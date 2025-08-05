/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */
console.log('Subtask - 1')

for(i = 61; i <= 100 ;i++){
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
for(i = 78; i <= 98 ;i++){
    if (i % 2 === 1){
        continue;
    }
    console.log('even', i)
}