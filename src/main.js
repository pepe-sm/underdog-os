const output = document.getElementById('terminal-output');
const desktop = document.getElementById('desktop');
const bootScreen = document.getElementById('boot-screen');

const bootLines = [
  "Initializing Underdog OS...",
  "Loading kernel modules...",
  "Injecting rage protocol...",
  "Decrypting failures.exe...",
  "Launching comeback.sh...",
  "Welcome back, Stephen. Time to rebuild."
];

let i = 0;

function typeLine() {
  if (i < bootLines.length) {
    output.innerHTML += bootLines[i] + "\n";
    i++;
    setTimeout(typeLine, 800);
  } else {
    setTimeout(() => {
      bootScreen.style.display = 'none';
      desktop.style.display = 'block';
    }, 1000);
  }
}

window.onload = typeLine;

function closeWindow(id) {
  document.getElementById(id).style.display = 'none';
}

// Drag logic
let dragItem = null;
let offsetX, offsetY;

document.querySelectorAll('.window').forEach(win => {
  win.addEventListener('mousedown', (e) => {
    dragItem = win;
    offsetX = e.clientX - win.offsetLeft;
    offsetY = e.clientY - win.offsetTop;
  });
});

document.addEventListener('mouseup', () => {
  dragItem = null;
});

document.addEventListener('mousemove', (e) => {
  if (dragItem) {
    dragItem.style.left = (e.clientX - offsetX) + 'px';
    dragItem.style.top = (e.clientY - offsetY) + 'px';
  }
});

function simulateTerminalCommand() {
  const typed = document.getElementById('typed-command');
  const command = "echo 'Welcome to the rebellion, Stephen.'";
  let index = 0;

  function typeChar() {
    if (index < command.length) {
      typed.textContent += command[index];
      index++;
      setTimeout(typeChar, 100);
    } else {
      const output = document.createElement('div');
      output.innerHTML = "<br><span class='prompt'>underdog@os:~$</span> Welcome to the rebellion, Stephen.";
      document.getElementById('terminal-display').appendChild(output);
    }
  }

  typeChar();
}

// Trigger after boot
setTimeout(simulateTerminalCommand, 6000); // Adjust timing to match boot sequence

