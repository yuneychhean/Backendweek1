import * as fs from "fs";

const filePath = "./hello.txt";
// // Write to a file (synchronously)
// fs.writeFileSync(filePath, "Hello, Node.js Hab");
// // Read the file (synchronously)
// const content = fs.readFileSync(filePath, "utf8");
// console.log("File content:", content);

fs.writeFile(filePath, "Hello NodeJS", (err) => {
  if (err) {
    console.error(err);
    return;
  }

  fs.readFile(filePath, "utf8", (err, content) => {
    if (err) {
      console.error(error);
      return;
    }
    console.log("File Content : ", content);
  });
});
