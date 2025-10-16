const text = "I love coding";
const firstThree = text.slice(0, 3);
const lastThree = text.slice(-3);

console.log(firstThree);
console.log(lastThree);

// Truncate long text
const description =
  "This is a very long description that we want to shorten. It contains many sentences and paragraphs of text that go on and on about various topics. The purpose of having such a lengthy description is to demonstrate how the slice method can be used to truncate text that exceeds a certain character limit.";
const short = description.slice(0, 165).trimEnd() + "...";

console.log(short);

// Get file extension
const filename = "photo.jpg";
const extension = filename.slice(filename.lastIndexOf("."));

console.log(`This is a ${extension} file.`);

// For arrays
const users = ["Ege", "Sarah", "Mike", "Lisa"];
firstUser = users.slice(0, 1);

console.log(firstUser);
