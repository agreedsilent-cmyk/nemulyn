function openModal() {
  document.getElementById('backdrop').style.display = 'flex';
}

function closeModal() {
  document.getElementById('backdrop').style.display = 'none';
  document.getElementById('successBox').style.display = 'none';
}

function completeDemoPurchase() {
  document.getElementById('successBox').style.display = 'block';
}

function scrollToProduct() {
  const productSection = document.querySelector('.card-wrap');
  productSection.scrollIntoView({ behavior: 'smooth' });
}
