//Functions group multiple steps together into a reuse able block.
// They help avoid repeating the same code and make programs cleaner and easier to maintain.

//Creating a fuction-

function printHello(){
    console.log("Hello User!")
};

printHello(); // calling fuction to execute the block of code wrriten inside the fuction.

// Arrow Fuctions
//Arrow fuctions are a shoter and modern version of writing fuctions.

let greet = () =>{
    console.log("Good Evening");
};

//Parameters 
//Parameters allow fuctions to accept inputs, making them felxible and reuseable.

const sum = (a, b) =>{     // a and b are the two parameters here
    console.log(a+b);
};

sum(2, 5);

//return
//Retune values allow fuctions to send results back after exection.

const getAge = () =>{
    const age = 20;

    return age;
}

const ageValue = getAge();
console.log(ageValue);