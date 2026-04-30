const translations = {
    pt: { "hero-title": "Tecnologia de Ponta", "hero-subtitle": "Inovação que transforma o seu dia a dia.", "prod1-name": "Laptop Pro 16", "prod2-name": "Smartphone X", "prod3-name": "Fone Noise Cancelling", "add-to-cart": "Adicionar", "cart-title": "Carrinho", "total": "Total", "checkout": "Finalizar" },
    es: { "hero-title": "Tecnología de Punta", "hero-subtitle": "Innovación que transforma tu día a día.", "prod1-name": "Portátil Pro 16", "prod2-name": "Smartphone X", "prod3-name": "Auriculares Noise Cancelling", "add-to-cart": "Añadir", "cart-title": "Carrito", "total": "Total", "checkout": "Finalizar" },
    en: { "hero-title": "Cutting-edge Tech", "hero-subtitle": "Innovation that transforms your daily life.", "prod1-name": "Laptop Pro 16", "prod2-name": "Smartphone X", "prod3-name": "Noise Cancelling Headphones", "add-to-cart": "Add to Cart", "cart-title": "Cart", "total": "Total", "checkout": "Checkout" }
};
let cart = [];
function setLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = translations[lang][key];
    });
}
document.getElementById('language-selector').addEventListener('change', (e) => setLanguage(e.target.value));
document.getElementById('theme-toggle').addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
});
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        cart.push({ name: card.querySelector('h3').textContent, price: card.querySelector('.price').textContent });
        document.getElementById('cart-count').textContent = cart.length;
        alert('Adicionado!');
    });
});
const modal = document.getElementById('cart-modal');
document.querySelector('.cart-icon').onclick = () => {
    const list = document.getElementById('cart-items');
    list.innerHTML = cart.map(i => `<div>${i.name} - ${i.price}</div>`).join('');
    modal.style.display = 'block';
};
document.querySelector('.close').onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if(e.target == modal) modal.style.display = 'none'; };
