// The page is built from your code and shown in a frame with the sandbox attribute
const cdn = 'https://cdn.jsdelivr.net/npm/';
const codeField = document.querySelector('#code');
const frame = document.querySelector('#frame');
const output = document.querySelector('#output');
const status = document.querySelector('#status');
const sizes = document.querySelectorAll('[data-width]');

// ---- the width of the screen: a big page is made smaller to fit in the frame ----
let width = 0;

function resize() {
  const place = frame.clientWidth;
  const real = width || place;
  const scale = Math.min(1, place / real);
  output.style.width = real + 'px';
  output.style.height = frame.clientHeight / scale + 'px';
  output.style.transform = scale < 1 ? `scale(${scale})` : '';
  for (const button of sizes) button.setAttribute('aria-pressed', Number(button.dataset.width) === width);
}

for (const button of sizes) {
  button.addEventListener('click', () => {
    width = Number(button.dataset.width);
    resize();
  });
}
if (frame.clientWidth < 500) width = 0;
addEventListener('resize', resize);
resize();

// ---- the page ----
function show(styles, body) {
  output.srcdoc = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${styles}
  <script src="${cdn}bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"><\/script>
</head>
<body>
${body}
</body>
</html>`;
}

const styles = `<link rel="stylesheet" href="${cdn}bootstrap@5.3.9/dist/css/bootstrap.min.css">`;
const run = () => show(styles, codeField.value);

let timer;
codeField.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(run, 500);
});
run();

