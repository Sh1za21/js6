let names = []
while (true) {
    let input = prompt("Enter command:")
    if (input === "stop") {
        break;
    }
    let parts = input.split(', ')
    let command = parts[0]
    let value = parts[1]
    if (command === 'add' && value) {
        names.push(value)
        console.log(value + " added to massive");
    } else if (command === 'del' && value) {
        let index = names.indexOf(value)
        if (index !== -1) {
            names.splice(index, 1)
            console.log(value + " deleted from massive");
        } else {
            console.log("Name " + value + "not found in list");

        }   
    }
    else {
        console.log(" Incorrect command or form.Use add, name or del, name");
    }
}
console.log("Final resul:", names);

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
let evenNumbers = []
let oddNumbers = []
 for (let i = 0; i < numbers.length; i++) {
   if (numbers[i] % 2 === 0) {
    evenNumbers.push(numbers[i])
   }else {
    oddNumbers.push(numbers[i])
   }
 }
 console.log("Even Numbers: " + evenNumbers);
 console.log("Odd Numbers: " + oddNumbers);

 