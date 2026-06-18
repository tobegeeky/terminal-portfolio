const output = document.querySelector('#output');
const input = document.querySelector('#input');

input.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const command = input.value.trim();
    input.value = '';

    if (command === '') return;

    printLine('shawn@terminal:~$ ' + command);
    handleCommand(command);
    printLine('');
  }
});

function printLine(text) {
  const line = document.createElement('p');
  line.textContent = text;
  output.appendChild(line);
  line.scrollIntoView();
}

function handleCommand(command) {
  switch (command) {
    case 'help':
      printLine('Available commands: help, about, whoami, clear, date');
      break;
    case 'about':
      printLine('A fake terminal. Built with vanilla JS.');
      break;
    case 'whoami':
      printLine('shawn — CS undergrad, FOSS enjoyer.');
      break;
    case 'date':
      printLine(new Date().toString());
      break;
    case 'clear':
      output.innerHTML = '';
      break;
    default:
      printLine('command not found: ' + command);
  }
}


function init() {
  printLine('Welcome to shawn@terminal');
  printLine('Type "help" to see available commands.');
  printLine('');
}

init();

