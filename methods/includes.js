// Check email
const exampleEmail = "ege@gmail.com";
const checkEmail = exampleEmail.includes("@") ? "valid" : "invalid";

console.log(`Email is ${checkEmail}`);

// Check if text contains a word
const searchTerm = "design";
const postText = "I love designing websites";

postText.includes(searchTerm) ? console.log("The post contains the search term!") : console.log("The post does not contain the search term!");
