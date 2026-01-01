let firstvalue = +prompt("Enter the first number")
let operation = +prompt("Enter the operation you want to perform.\n 1.    + \n 2.     - \n 3.    * \n 4.    /")
let secondvalue = +prompt("Enter the second value")

switch(operation){
    case 1:
        console.log(`${firstvalue + secondvalue}`)
    break;

    case 2:
        console.log(`${firstvalue - secondvalue}`)
    break;

    case 3:
        console.log(`${firstvalue * secondvalue}`)
    break;

    case 4:
        console.log(`${firstvalue / secondvalue}`)
    break;

}