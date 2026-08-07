const fs = require('fs');
const path = './public/curriculum/days/day001.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

const quizTask = data.missions[0].tasks.find(t => t.id === '08');

quizTask.questions = [
  {
    q: "What will be the output of `type(3.14)` in Python?",
    options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'str'>"],
    correctOption: 1,
    explanation: "In Python, decimal numbers are represented using the float data type. There is no double type in standard Python."
  },
  {
    q: "Which of the following is a valid variable name in Python?",
    options: ["1_user_name", "user-name", "user_name_1", "user name"],
    correctOption: 2,
    explanation: "Variable names cannot start with a number, cannot contain hyphens, and cannot contain spaces. Underscores are allowed."
  },
  {
    q: "If you run `age = input('Enter age: ')` and the user types 25, what is the data type of the `age` variable?",
    options: ["Integer", "String", "Float", "Boolean"],
    correctOption: 1,
    explanation: "The input() function ALWAYS returns a string, even if the user types a number. You must cast it using int() if you need an integer."
  },
  {
    q: "How would you correctly format a string using f-strings to print a variable `score`?",
    options: ["print(f'Your score is {score}')", "print('Your score is {score}')", "print(f'Your score is ' + score)", "print('Your score is %score')"],
    correctOption: 0,
    explanation: "F-strings require an 'f' before the opening quote, and variables are placed inside curly braces {} directly within the string."
  },
  {
    q: "What is the result of the following code: `print(int('10') + 5)`?",
    options: ["105", "15", "TypeError", "510"],
    correctOption: 1,
    explanation: "We first cast the string '10' into an integer using int(). Then we add 5, resulting in 15."
  }
];

fs.writeFileSync(path, JSON.stringify(data, null, 2));
console.log("Quiz updated successfully!");
