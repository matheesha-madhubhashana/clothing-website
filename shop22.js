let cartCount = 0;

function addToCart() {

    cartCount = cartCount + 1;

    document.getElementById("cart-count").innerHTML =
        "Cart (" + cartCount + ")";

    alert("Product added to cart!");

}