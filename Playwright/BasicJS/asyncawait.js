// Some operations take time to complete such as loading data or performing external tasks.
// JS handles these using asynchronous behavior.

//Async
// Marks a function as asynchronous, meaning it may take time to complete.

//Await
//Pauses execution until the task finishes befor moving to next step.

//Importance of Async/Await 
//Ensures steps execute in the correct order and prevents unstable or unpredictable behavior.
//This concept is critical for relaible automation scrpits.

//Example 
async function loadData() {
    await fetch("https://example.com");
};

