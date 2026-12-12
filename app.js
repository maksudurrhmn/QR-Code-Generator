const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const generateBtn = document.getElementById('generate-btn');
const downBtn = document.getElementById('download-btn');

const showQrCode = document.getElementById('qr-result');
const message = document.getElementById('message');

let qrCode = null;

// Generate QR code
generateBtn.addEventListener('click', generateQRCode);

// Regenerate QR code when size changes
sizes.addEventListener('change', () => {
  if (qrText.value.trim()) {
    generateQRCode();
  }
});

// Generate QR code
function generateQRCode() {
  const text = qrText.value.trim();
  const size = Number(sizes.value);

  // Validate input
  if (!text) {
    showQrCode.innerHTML = '';
    downBtn.disabled = true;
    message.textContent = 'Please enter some text or a URL.';
    return;
  }

  // Validate size
  if (!Number.isInteger(size) || size < 100 || size > 1000) {
    message.textContent = 'Please select a valid QR code size.';
    return;
  }

  // Check library availability
  if (typeof QRCode === 'undefined') {
    message.textContent = 'QR code library could not be loaded.';
    return;
  }

  try {
    // Clear previous QR code
    showQrCode.innerHTML = '';

    // Generate new QR code
    qrCode = new QRCode(showQrCode, {
      text: text,
      width: size,
      height: size,
      colorDark: '#000000',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H,
    });

    downBtn.disabled = false;
    message.textContent = 'QR code generated successfully!';
  } catch (error) {
    showQrCode.innerHTML = '';
    qrCode = null;
    downBtn.disabled = true;
    message.textContent = 'Unable to generate QR code. Please try again.';
    console.error('QR generation error:', error);
  }
}

// Download QR code
downBtn.addEventListener('click', () => {
  if (!qrCode || !showQrCode.children.length) {
    message.textContent = 'Please generate a QR code first.';
    return;
  }

  const canvas = showQrCode.querySelector('canvas');
  const image = showQrCode.querySelector('img');

  let imageUrl = '';

  if (canvas) {
    imageUrl = canvas.toDataURL('image/png');
  } else if (image) {
    imageUrl = image.src;
  }

  if (!imageUrl) {
    message.textContent = 'QR code image is not available.';
    return;
  }

  const downloadLink = document.createElement('a');

  downloadLink.href = imageUrl;
  downloadLink.download = 'QRCode.png';

  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();

  message.textContent = 'QR code downloaded successfully!';
});
