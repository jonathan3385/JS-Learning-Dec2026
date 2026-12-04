// Scenario: A developer is trying to print the value of num3, but the console displays an error. 

//Troubleshoot this code:

let num1 = 10;              //Battalion level or Global
let num2 = 20;
let num3 = 30;              //added to

    {
        //let num3 = 30;        //moved to become a global variable //Company level or Function/Local
        console.log(num1);      
        console.log(num2);
    }

console.log(num3);      //battalion doesn't recognize company policies

/*  Questions:

Why does console.log(num3) throw an error? 

It is (ReferenceError: num3 is not defined.) undefined at battalion level 

Why can num1 and num2 be accessed inside the curly-braces?

    The variables are declared in the global scope. they can be used at any level within the project.
    (if you link the page it can also be used on other pages, as references.)
How would you correct the code so that all three variables can be printed?

see code above

*/

//console.log(explain all your logic process);