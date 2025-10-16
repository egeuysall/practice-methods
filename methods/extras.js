const email = "ege@example.com";

// startsWith - check beginning
egeMail = email.startsWith("ege") ? "This email belongs to Ege" : "This email doesn't belong to Ege";
console.log(egeMail);

// endsWith - check end
console.log(email.endsWith(".com"));
console.log(email.endsWith(".org"));

// charAt or [index] - get character at position
console.log(email.charAt(0));
console.log(email[0]);
console.log(email[3]);

// Real examples
const filename = "photo.jpg";
if (filename.endsWith(".jpg") || filename.endsWith(".png")) {
  console.log("Valid image");
}

const url = "/dashboard/settings";
if (url.startsWith("/dashboard")) {
  console.log("User is in dashboard");
}
