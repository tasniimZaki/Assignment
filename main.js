
//1. Write a function that logs the current file path and directory.

// const path = require("node:path");
// function showCurrentPath() {
//     console.log({
//         File: __filename,
//         Dir: __dirname
//     });
// }

// showCurrentPath();

//==========================================================================================

//2. Write a function that takes a file path and returns its file name.

// const path = require("node:path");
// function getFileName() {
//     return path.basename(__filename);
// }

// const fileName = getFileName();
// console.log(fileName); 


//==============================================================================================

//3. Write a function that builds a path from an object

// const path = require("node:path");
// function buildFilePath(file) {
//     return file.dir + "/" + file.name + file.ext;
// }
// const myFile = { dir: "/folder", name: "app", ext: ".js" };
// console.log(buildFilePath(myFile)); 

//===============================================================================================

//4. Write a function that returns the file extension from a given file path.

// const path = require("node:path");
// function getFileExtension(filePath) {
//     return path.extname(filePath);
// }
// console.log(getFileExtension("/docs/readme.md")); 

//===================================================================================================

//5. Write a function that parses a given path and returns its name and ext. 

// const path = require("node:path");
// function parseFile(filePath) {
//     return {
//         Name: path.basename(filePath, path.extname(filePath)), 
//         Ext: path.extname(filePath)                             
//     };
// }
// console.log(parseFile("/home/app/main.js"));

//======================================================================================================

//6. Write a function that checks whether a given path is absolute. 

// const path = require("node:path");
// function isAbsolutePath(filePath) {
//     return path.isAbsolute(filePath);
// }
// console.log(isAbsolutePath("/home/user/file.txt")); 

//=========================================================================================================

//7. Write a function that joins multiple segments 

// const path = require("node:path");
// function joinPath(...segments) {
//     return path.join(...segments);
// }
// console.log(joinPath("src", "components", "App.js")); 

//========================================================================================================

//8. Write a function that resolves a relative path to an absolute one.

// const path = require("node:path");
// function resolvePath(relativePath) {
//     return path.resolve(relativePath);
// }
// console.log(resolvePath("./index.js")); 

//========================================================================================================

//9. Write a function that joins two paths.

// const path = require("node:path");
// function joinTwoPaths(path1, path2) {
//     return path.join(path1, path2);
// }
// console.log(joinTwoPaths("/folder1", "folder2/file.txt")); 

//=============================================================================================================

//10. Write a function that deletes a file asynchronously.

// const fs = require("node:fs");
// function deleteFileAsync(filePath) {
//     fs.unlink(filePath, (err) => {
//         if (err) {
//             console.log("File not found.");
//         } else {
//             console.log("File deleted.");
//         }
//     });
// }
// deleteFileAsync("D:/Node Js Route/Assignments/Assignments Solve/Week 3/file.txt");

//=================================================================================================================

//11. Write a function that creates a folder synchronously.

// const fs = require("node:fs");
// function createFolderSync(folderPath) {
//     try {
//         fs.mkdirSync(folderPath, { recursive: true });
//         console.log("Success");
//     } catch (err) {
//         console.log("Error:", err.message);
//     }
// }
// createFolderSync("D:/Node Js Route/Assignments/Assignments Solve/Week 3/NewFolder");

//===================================================================================================================

//12. Create an event emitter that listens for a "start" event and logs a welcome message.

// const EventEmitter = require("node:events");
// const myEmitter = new EventEmitter();
// myEmitter.on("start", () => {
// console.log("Welcome event triggered!");
// });
// myEmitter.emit("start");

//===================================================================================================================

//13. Emit a custom "login" event with a username parameter. 

// const EventEmitter = require("node:events");
// const myEmitter = new EventEmitter();
// myEmitter.on("login", (username) => {
// console.log(`User logged in: ${username}`);
// });
// myEmitter.emit("login", "Ahmed");

//================================================================================================================

//14. Read a file synchronously and log its contents.

// const fs = require("node:fs");
// function showFileContent(filePath) {
// try {
// const data = fs.readFileSync(filePath, "utf8");
// console.log("the file content =>", data);
// } catch (err) {
// console.log("Error:", err.message);
// }
// }
// showFileContent("./notes.txt");

//================================================================================================================

//15. Write asynchronously to a file.

// const fs = require("node:fs");
// function writeFileAsync(filePath, content) {
//     fs.writeFile(filePath, content, (err) => {
//         if (err) {
//             console.log("Error:", err.message);
//         } else {
//             console.log("File saved successfully.");
//         }
//     });
// }
// writeFileAsync("./async.txt", "Async save");

//==============================================================================================================

//16. Check if a directory exists.

// const fs = require("node:fs");
// function checkDirectoryExists(path) {
// const exists = fs.existsSync(path);
// console.log(exists);
// }
// checkDirectoryExists("./notes.txt");

//============================================================================================================

//17. Write a function that returns the OS platform and CPU architecture. 

// const os = require("node:os");
// function getOSInfo() {
//     const info = {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
//     console.log(info);
// }
// getOSInfo();

//====================================================================================================================


console.log("main.js")










    


