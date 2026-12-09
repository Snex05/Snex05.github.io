// LINE QR popup
const lineDialog = document.getElementById('line-dialog');
const openLineDialog = () => lineDialog.classList.add('is-open');
const closeLineDialog = () => lineDialog.classList.remove('is-open');

document.getElementById('line-open-contact').addEventListener('click', openLineDialog);
document.getElementById('line-close').addEventListener('click', closeLineDialog);
lineDialog.addEventListener('click', event => {
    if (event.target === lineDialog) closeLineDialog();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLineDialog();
});

const lineQrImage = document.getElementById('line-qr-image');
const qrMissing = document.getElementById('qr-missing');
lineQrImage.addEventListener('error', () => {
    lineQrImage.style.display = 'none';
    qrMissing.style.display = 'block';
});
