function spinWords(string){
    let wordList = string.split(" ");
    for (let i = 0; i < wordList.length; i++) {
        if (wordList[i].length >= 5) {
            let spunWord = wordList[i].split("").reverse().join("");;
            wordList[i] = spunWord;
        }
    }
    let spunWords = wordList.join(" ");
    return spunWords;
};
console.log(spinWords("Hey fellow warriors"));