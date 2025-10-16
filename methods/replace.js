// Replace only the first match
const text = "I love cats and cats are cool";
text.replace("cats", "dogs");

// Format URLS
const blogTitle = "Learn Methods";
const slug = blogTitle.toLowerCase().replaceAll(" ", "-");

console.log(slug);

// Clean up phone numbers
const phone = "(555) 123-4567";
const cleaned = phone.replaceAll("(", "").replaceAll(")", "").replaceAll("-", "").replaceAll(" ", "");

console.log(cleaned);
