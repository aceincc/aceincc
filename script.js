let count = 0;

function addToCart(productName) {
  count++;
  // Update the cart counter in the top-right nav
  document.getElementById('cart-count').innerText = count;
  
  // Create a clean console log or quick native alert
  alert(productName + ' added to your cart!');
}