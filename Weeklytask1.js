const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Kalimat palindrom ? ', text => {

const textArray = text.split("");
const compareText = textArray.slice().reverse();

if (textArray.join("") === compareText.join("")) {
    console.log(`Kalimat ${text} adalah text palindrom`);
} else {
    console.log(`Kalimat ${text} adalah bukan text palindrom`);
}
readline.close();
});
