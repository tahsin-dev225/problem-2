
// 1
function countChars(str) {
  const wordCount = {};

  for (let char of str) {
    wordCount[char] = (wordCount[char] || 0) + 1;
  }

  return wordCount;
}

// console.log(countChars("hello"));

// 2
function reverseString(str) {
  let reverse = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
  }
  return reverse;
}

// console.log(reverseString("hello"));

// 3
function biggestNum(arr) {
  let bigNum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > bigNum) {
      bigNum = arr[i];
    }
  }
  return bigNum;
}

// console.log(biggestNum([1, 2, 3, 4, 5]));

// 4
function palindrome(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed === str;
}

// console.log(palindrome("hello"));
// console.log(palindrome("madam"));

function sumOfArr(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// console.log(sumOfArr([1, 2, 3, 4, 5]));

// 6
function removeDuplicates(arr) {
  const uniqeArr = [];
  for (let i = 0; i < arr.length; i++) {
    let found = false;
    for (let j = 0; j < uniqeArr.length; j++) {
      if (arr[i] === uniqeArr[j]) {
        found = true;
        break;
      }
    }
    if (!found) {
      uniqeArr.push(arr[i]);
    }
  }
  return uniqeArr;
}

// console.log(removeDuplicates([1, 2, 3, 2, 1]));

// 7
function findVowel(str) {
  let vowelCount = 0;
  for (let char of str) {
    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
      vowelCount++;
    }
  }
  return vowelCount;
}

// console.log(findVowel("hello"));

// 8
function sumOfEvenNumber(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }
  return sum;
}

// console.log(sumOfEvenNumber([1, 2, 3, 4, 5]));

// 9
function convertFirstLetterOfEveryWordToUppercase(str) {
  let upperCase = '';
  str = str.toLowerCase();


  for (let i = 0; i < str.length; i++) {
    if (i === 0 || str[i - 1] === ' ') {
      upperCase += str[i].toUpperCase();
    } else {
      upperCase += str[i];
    }
  }
  return upperCase;
}

// console.log(convertFirstLetterOfEveryWordToUppercase("hello world"));

// 10
function paginatioConcept(array, page, limit) {
  const pagination = [];

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;



  for (let i = startIndex; i < endIndex; i++) {
    pagination.push(array[i]);
  }
  return pagination;
}

console.log(paginatioConcept([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2, 3));
