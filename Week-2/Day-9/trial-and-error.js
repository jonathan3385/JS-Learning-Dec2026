/*

const person = {
name: "Alex",
greet: function () {
console.log("Hi, " + this.title + this.name);
},
title: "Mr. "
};

person.greet(); //Hi, Alex
*/


const person = {
    name: "Alex",
    greet: () => {
        console.log("Hi, " + this.name);
    }
    greet();
};

/*

const person
    objects
  ---->  Name         Values || this.
         ------>> "Alex"
            
         greet
         ----> arrow function =>
                        =====>>>>
                                console.log //Prints out whatever we tell it to.
                                ------>
                                          string = "Alex"

                                          this.name || person.name (Do not use)

                                          undefined

                                          */


const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter((number) => number % 2 === 0);

const oddNumbers = numbers.filter((number) => number % 2 !== 0);


