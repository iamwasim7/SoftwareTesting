//Clases are used to group releated actions together in one place.
//They help organize code and improve structure and readability.
//In automation, classes are commonly used to represent pages or modules.

//Methods 
//Methods are functions defined inside a class.
//They perform specific actions to that class.
class loginPage{
    login(){
        console.log("You are Logged IN!")
    };
    forgotPass(){
        console.log("I forgot my password!")
    };
};

//Objects and methods calling 
//Objects are instances created from classes.
//They allow access to the class methods.
//Methods are called using the dot operator.

const loginPageObject = new loginPage();
loginPageObject.login(); //calling 