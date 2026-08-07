const fs = require('fs');
const path = './public/curriculum/days/day001.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

const questionsTask = data.missions[0].tasks.find(t => t.id === '06');

questionsTask.tasks[0].content = `### Task

Print \`Hello, World!\` to stdout.

### Input Format

You do not need to read any input in this challenge.

### Output Format

Print \`Hello, World!\` to stdout.

### Sample Output 0

\`\`\`
Hello, World!
\`\`\``;

questionsTask.tasks[1].content = `### Task

The provided code stub reads two integers from STDIN, \`a\` and \`b\`. Add code to print three lines where:
1. The first line contains the sum of the two numbers.
2. The second line contains the difference of the two numbers (first - second).
3. The third line contains the product of the two numbers.

### Example
\`a = 3\`
\`b = 5\`

Print the following:
\`\`\`
8
-2
15
\`\`\`

### Input Format

The first line contains the first integer, \`a\`.
The second line contains the second integer, \`b\`.

### Constraints
\`1 <= a <= 10^10\`
\`1 <= b <= 10^10\`

### Output Format

Print the three lines as explained above.

### Sample Input 0
\`\`\`
3
2
\`\`\`

### Sample Output 0
\`\`\`
5
1
6
\`\`\``;

fs.writeFileSync(path, JSON.stringify(data, null, 2));
console.log("JSON fixed successfully!");
