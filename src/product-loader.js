import { products } from './products-data.js';

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        // Default to first product or handle error if no ID provided
        // For now, let's just redirect to products page or show the first one
        // window.location.href = 'products.html';
        return;
    }

    const product = products.find(p => p.id === productId);

    if (product) {
        document.title = `${product.name} - MaFood`;

        // Breadcrumb
        const breadcrumbName = document.getElementById('breadcrumb-name');
        if (breadcrumbName) breadcrumbName.textContent = product.name;

        // Image
        const productImage = document.getElementById('product-image');
        if (productImage) {
            productImage.src = product.image;
            productImage.alt = product.name;
        }

        // Badge
        const badgeContainer = document.getElementById('badge-container');
        if (badgeContainer) {
            if (product.badge) {
                badgeContainer.innerHTML = `<span class="bg-${product.badgeColor === 'orange' ? 'orange-100 text-orange-800' : 'green-100 text-green-800'} text-sm font-bold px-3 py-1 rounded-full">${product.badge}</span>`;
            } else {
                badgeContainer.innerHTML = '';
            }
        }

        // Info
        const productName = document.getElementById('product-name');
        if (productName) productName.textContent = product.name;

        const productPrice = document.getElementById('product-price');
        if (productPrice) productPrice.innerHTML = `${product.price} € <span class="text-sm text-gray-400 font-normal">/ ${product.unit}</span>`;

        const productDescription = document.getElementById('product-description');
        if (productDescription) productDescription.textContent = product.description;

        // Benefits
        const benefitsContainer = document.getElementById('benefits-container');
        if (benefitsContainer) {
            benefitsContainer.innerHTML = product.benefits.map(benefit => `
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <span class="text-gray-700">${benefit}</span>
                </div>
            `).join('');
        }
    }
});
