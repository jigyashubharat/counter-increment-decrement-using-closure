// let count = 0 ;

// const buttons = document.querySelectorAll('[data-action]');
// const valueE1 = document.querySelector('[data-role="value"]');

// buttons.forEach(button => {
//     button.addEventListener('click', () => {
//         let strType = button.dataset.action;

//         if(strType === 'increment'){
//             count++;
//         }else if (strType === 'decrement') {
//             count--;
//         }else if(strType === 'step-down') {
//             count -= 10;
//         }else if(strType === 'step-up'){
//             count += 10;
//         }else if(strType === 'reset'){
//             count = 0;
//         }
//         valueE1.textContent = count;
//     });
// });
function createCounter(params) {
   let count = 0; 
    return {
            increment: () =>count++,
            decrement:() => count--,
            stepUp: () =>count =+ 10, 
            stepDown: () => count -= 10,
            reset: () => count = 0,
            getValue: () => count
    }; 
 }

let counter = createCounter()

const buttons = document.querySelectorAll('[data-action]');
const valueE1 = document.querySelector('[data-role="value"]');

buttons.forEach(button => {
    button.addEventListener('click', () => {
           const strVal = button.dataset.action; 
           if(strVal === 'increment'){
            counter.increment();
           }else if (strVal === 'decrement') {
            counter.decrement();
           } else if (strVal === 'step-up') {
            counter.stepUp();
           } else if (strVal === 'step-down') {
            counter.stepDown();
           } else if (strVal === 'reset') {
            counter.reset();
        }

        valueE1.textContent = counter.getValue();
    });    
});




