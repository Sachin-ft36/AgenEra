const jsCode = `var name = await input('what is your name:')
var age = int(await input('what is your age:'))
print(name)
print(age)`;

const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
try {
  const executor = new AsyncFunction('print', 'type', 'len', 'str', 'int', 'float', 'list', 'open', 'input', jsCode);
  executor(
    console.log,
    null, null, null,
    (x) => parseInt(x),
    null, null, null,
    async (prompt) => { console.log('PROMPT:', prompt); return '21'; }
  ).then(() => console.log('Done')).catch(e => console.error('Exec error:', e.message));
} catch(e) {
  console.error('Compile error:', e.message);
}
