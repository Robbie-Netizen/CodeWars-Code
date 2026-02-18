function disemvowel(str) {
    let wordList = str.split(" ");
    for (let i = 0; i < wordList.length; i++) {
        let word = wordList[i];
        let newWord = "";
        for (let j = 0; j < word.length; j++) {
            let char = word[j];
            if (char.toLowerCase() !== "a" && char.toLowerCase() !== "e" && char.toLowerCase() !== "i" && char.toLowerCase() !== "o" && char.toLowerCase() !== "u") {
                newWord += char;
            }
        }
        wordList[i] = newWord;
    }
    return wordList.join(" ");
}