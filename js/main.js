const canvas = document.getElementById('main-canvas');
const ctx = canvas.getContext('2d');
const colorOptions = document.querySelectorAll('.color-option');
const colorPicker = document.getElementById('color-picker');
const brushSizeInput = document.getElementById('brush-size');
const sizeValue = document.getElementById('size-value');
const clearBtn = document.getElementById('clear-btn');
const saveBtn = document.getElementById('save-btn');
const brushTool = document.getElementById('brush-tool');
const eraserTool = document.getElementById('eraser-tool');

let isDrawing = false;
let color = '#1e1e2e';
let brushSize = 10;
let isEraser = false;

// Initialize Canvas Size
function initCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    // Set white background by default
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Reset brush settings after resize
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
}

window.addEventListener('resize', initCanvas);
initCanvas();

// Drawing logic
function startDrawing(e) {
    isDrawing = true;
    draw(e);
}

function stopDrawing() {
    isDrawing = false;
    ctx.beginPath();
}

function draw(e) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.strokeStyle = isEraser ? '#ffffff' : color;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

// Event Listeners for Drawing
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
window.addEventListener('mouseup', stopDrawing);

// Touch Support
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    startDrawing(e);
});
canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    draw(e);
});
canvas.addEventListener('touchend', stopDrawing);

// Color Selection
colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        colorOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        color = option.dataset.color;
        colorPicker.value = color;
        isEraser = false;
        brushTool.classList.add('active');
        eraserTool.classList.remove('active');
    });
});

colorPicker.addEventListener('input', (e) => {
    color = e.target.value;
    isEraser = false;
    colorOptions.forEach(opt => opt.classList.remove('active'));
    brushTool.classList.add('active');
    eraserTool.classList.remove('active');
});

// Brush Size
brushSizeInput.addEventListener('input', (e) => {
    brushSize = e.target.value;
    sizeValue.innerText = `${brushSize}px`;
});

// Tools
brushTool.addEventListener('click', () => {
    isEraser = false;
    brushTool.classList.add('active');
    eraserTool.classList.remove('active');
});

eraserTool.addEventListener('click', () => {
    isEraser = true;
    eraserTool.classList.add('active');
    brushTool.classList.remove('active');
});

// Clear
clearBtn.addEventListener('click', () => {
    if (confirm('هل أنت متأكد من مسح اللوحة بالكامل؟')) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
});

// Save
saveBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `chromaflow-art-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
});
