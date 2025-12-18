document.querySelector(".shop-btn").addEventListener("click", function() {
    alert("Welcome to C. Stationery Shop!");
});

document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        console.log('Product clicked:', card.querySelector('h4').textContent);
    });
});

const categoryItems = document.querySelectorAll('.category-item');
const productsBooks = document.querySelector('.products-books');
const productsBackpacks = document.querySelector('.products-backpacks');
const productsPencilCases = document.querySelector('.products-pencil-cases');

categoryItems.forEach(item => {
    item.addEventListener('click', () => {
        categoryItems.forEach(item => item.classList.remove('active'));
        item.classList.add('active');
        
        if (item.dataset.category === 'books') {
            productsBooks.style.display = 'flex';
            productsBackpacks.style.display = 'none';
            productsPencilCases.style.display = 'none';
        } else if (item.dataset.category === 'backpacks') {
            productsBooks.style.display = 'none';
            productsBackpacks.style.display = 'flex';
            productsPencilCases.style.display = 'none';
        } else if (item.dataset.category === 'pencil-cases') {
            productsBooks.style.display = 'none';
            productsBackpacks.style.display = 'none';
            productsPencilCases.style.display = 'flex';
        }
    });
});

