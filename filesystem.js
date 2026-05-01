const fs = require('fs');

const info = "Name: [Mehru]\nRoll No: [2502133]\nCourse: Web Technologies";
fs.writeFileSync('notes.txt', info);


fs.appendFileSync('notes.txt', '\nStatus: Lab 2 Completed Successfully!');


const content = fs.readFileSync('notes.txt', 'utf8');
console.log('--- Reading from notes.txt ---');
console.log(content);