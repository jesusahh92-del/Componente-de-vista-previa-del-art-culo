const shareBtn = document.getElementById('sharebtn');
const shareMenu = document.getElementById('sharemenu');

shareBtn.addEventListener('click', () => {

    shareMenu.classList.toggle('active');

    shareBtn.classList.toggle('btn-active')
});