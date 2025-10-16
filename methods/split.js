// Splitting a sentence with a space
const sentence = "I love coding";
const words = sentence.split(" ");

console.log(words);

// Splitting terms with a comma
const skills = "coding, designing, programming";
const skillWords = skills.split(",");

console.log(skillWords);

// Splitting an email with a custom separator
const email = "ege@example.com";
const parts = email.split("@");

const username = parts[0];
const domain = parts[1];

console.log(`Hey ${username}, check out ${domain}!`);
