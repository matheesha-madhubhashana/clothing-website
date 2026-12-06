// Select all category radio buttons
const categoryFilters = document.querySelectorAll('input[name="category"]');

// Select all product cards
const products = document.querySelectorAll('.product-card');

// Select all price radio buttons
const priceFilters = document.querySelectorAll('input[name="price"]');

// Select all size radio buttons
const sizeFilters = document.querySelectorAll('input[name="size"]');

// Listen for changes in category selection
categoryFilters.forEach(function(filter) {

    filter.addEventListener('change', function() {

        // Get the selected category
        const selectedPrice = document.querySelector('input[name="price"]:checked').value;
        const selectedCategory = filter.value;

        // Check every product
        products.forEach(function(product) {

            // Get the product category
            const productCategory = product.dataset.category;

            // Compare the categories
            if (selectedCategory === "all" || selectedCategory === productCategory) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

});
//price event listener
priceFilters.forEach(function(filter) {

    filter.addEventListener('change', function() {

        const selectedPrice = filter.value;

        products.forEach(function(product) {

        const productPrice = Number(product.dataset.price);
        if (selectedPrice === "any" ||
            (selectedPrice === "under-5000" && productPrice < 5000) ||
            (selectedPrice === "5000-7999" && productPrice >= 5000 && productPrice <= 7999) ||
            (selectedPrice === "8000-plus" && productPrice >= 8000)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }
        });

    });

});
// Listen for changes in size selection
sizeFilters.forEach(function(filter) {
    filter.addEventListener('change', function() {
        const selectedSize = filter.value;
        products.forEach(function(product) {
            const productSizes = product.dataset.sizes.split(",");

            const categoryMatch = selectedCategory === "all" || selectedCategory === productCategory;

            const priceMatch = selectedPrice === "any" ||
                (selectedPrice === "under-5000" && productPrice < 5000) ||
                (selectedPrice === "5000-7999" && productPrice >= 5000 && productPrice <= 7999) ||
                (selectedPrice === "8000-plus" && productPrice >= 8000);

            const sizeMatch = selectedSize === "any" || productSizes.includes(selectedSize);

            if (categoryMatch && priceMatch && sizeMatch) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

            if (selectedSize === "any" || productSizes.includes(selectedSize)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });

});
function applyFilters() {

    const selectedCategory = document.querySelector('input[name="category"]:checked').value;
    const selectedPrice = document.querySelector('input[name="price"]:checked').value;
    const selectedSize = document.querySelector('input[name="size"]:checked').value;

products.forEach(function(product) {

    const productCategory = product.dataset.category;
    const productPrice = Number(product.dataset.price);
    const productSizes = product.dataset.sizes.split(",");

});
}
// Select all three filter groups
const allFilters = document.querySelectorAll(
    'input[name="category"], input[name="price"], input[name="size"]'
);

// Listen for changes in all filters
allFilters.forEach(function(filter) {

    filter.addEventListener('change', applyFilters);

});

// Apply filters when the page loads
applyFilters();