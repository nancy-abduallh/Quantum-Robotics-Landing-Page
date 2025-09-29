document.addEventListener('DOMContentLoaded', () => {
    const cartCountEl = document.querySelector(".cart-count");
    const wishlistCountEl = document.querySelector(".wishlist-count");

    const toggles = document.querySelectorAll(".theme-toggle");
    const body = document.body;

    if (localStorage.getItem("theme") === "dark") {
        body.setAttribute("data-theme", "dark");
    }

    toggles.forEach(toggle => {
        toggle.addEventListener("click", () => {
            if (body.getAttribute("data-theme") === "dark") {
                body.removeAttribute("data-theme");
                localStorage.setItem("theme", "light");
            } else {
                body.setAttribute("data-theme", "dark");
                localStorage.setItem("theme", "dark");
            }
        });
    });

    const scrollBtn = document.getElementById("scrollToTop");
    window.addEventListener("scroll", () => {
      const navbar = document.querySelector('.navbar');
      const hamburger = document.querySelector(".hamburger-menu");
  
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        if (hamburger) hamburger.style.filter = "invert(1)";
      } else {
        navbar.classList.remove('scrolled');
        if (hamburger) hamburger.style.filter = "invert(0)";
      }
  
      if (window.scrollY > 300) {
        scrollBtn.classList.add("show");
      } else {
        scrollBtn.classList.remove("show");
      }
    });

    function updateCounts() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        cartCountEl.textContent = cart.length;
        wishlistCountEl.textContent = wishlist.length;

        if (cart.length > 0) {
            cartCountEl.classList.add('visible');
        } else {
            cartCountEl.classList.remove('visible');
        }

        if (wishlist.length > 0) {
            wishlistCountEl.classList.add('visible');
        } else {
            wishlistCountEl.classList.remove('visible');
        }
    }

    function removeItem(listName, itemId) {
        let list = JSON.parse(localStorage.getItem(listName)) || [];
        list = list.filter(item => item.id !== itemId);
        localStorage.setItem(listName, JSON.stringify(list));
        updateCounts();
        renderPage(); 
    }

    function renderPage() {
        if (document.querySelector('.cart-page')) {
            renderCart();
        }
        if (document.querySelector('.wishlist-page')) {
            renderWishlist();
        }
    }

    function renderCart() {
        const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        const cartItemsContainer = document.getElementById('cart-items');
        const cartSummary = document.getElementById('cart-summary');
        cartItemsContainer.innerHTML = '';
        cartSummary.innerHTML = ''; 

        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-message">Your cart is empty. <a href="index.html#products">Shop now!</a></p>';
            cartSummary.style.display = 'none';
            return;
        }

        cartSummary.style.display = 'block';
        let subtotal = 0;

        cartItems.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            const price = parseFloat(item.price);
            subtotal += price;

            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="item-price">$${price.toLocaleString()}</p>
                </div>
                <div class="item-actions">
                    <button class="btn btn-cta move-to-wishlist" data-id="${item.id}">Move to Wishlist</button>
                    <button class="btn btn-subscribe remove-from-cart" data-id="${item.id}">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        const tax = subtotal * 0.08;
        const total = subtotal + tax;

        cartSummary.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-details">
                <span>Subtotal:</span>
                <span>$${subtotal.toLocaleString()}</span>
            </div>
            <div class="summary-details">
                <span>Tax (8%):</span>
                <span>$${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div class="summary-details total">
                <span>Total:</span>
                <span>$${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <button class="btn btn-cta checkout-btn">Proceed to Checkout</button>
        `;

        document.querySelectorAll('.remove-from-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                removeItem('cart', itemId);
            });
        });

        document.querySelectorAll('.move-to-wishlist').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                const cart = JSON.parse(localStorage.getItem('cart')) || [];
                const itemToMove = cart.find(item => item.id === itemId);
                if (itemToMove) {
                    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
                    if (!wishlist.some(item => item.id === itemId)) {
                        wishlist.push(itemToMove);
                        localStorage.setItem('wishlist', JSON.stringify(wishlist));
                        removeItem('cart', itemId);
                        alert(`${itemToMove.name} moved to your wishlist!`);
                    } else {
                        alert(`${itemToMove.name} is already in your wishlist!`);
                    }
                }
            });
        });
    }

    function renderWishlist() {
        const wishlistItems = JSON.parse(localStorage.getItem('wishlist')) || [];
        const wishlistItemsContainer = document.getElementById('wishlist-items');
        wishlistItemsContainer.innerHTML = '';

        if (wishlistItems.length === 0) {
            wishlistItemsContainer.innerHTML = '<p class="empty-message">Your wishlist is empty. <a href="index.html#products">Start adding some items!</a></p>';
            return;
        }

        wishlistItems.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('wishlist-item');
            const price = parseFloat(item.price);

            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
                <div class="wishlist-item-details">
                    <h3>${item.name}</h3>
                    <p class="item-price">$${price.toLocaleString()}</p>
                </div>
                <div class="item-actions">
                    <button class="btn btn-cta add-to-cart" data-id="${item.id}">Add to Cart</button>
                    <button class="btn btn-subscribe remove-from-wishlist" data-id="${item.id}">Remove</button>
                </div>
            `;
            wishlistItemsContainer.appendChild(itemElement);
        });

        document.querySelectorAll('.remove-from-wishlist').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                removeItem('wishlist', itemId);
            });
        });

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
                const itemToAdd = wishlist.find(item => item.id === itemId);
                if (itemToAdd) {
                    const cart = JSON.parse(localStorage.getItem('cart')) || [];
                    if (!cart.some(item => item.id === itemId)) {
                        cart.push(itemToAdd);
                        localStorage.setItem('cart', JSON.stringify(cart));
                        removeItem('wishlist', itemId);
                        alert(`${itemToAdd.name} added to your cart!`);
                    } else {
                        alert(`${itemToAdd.name} is already in your cart!`);
                    }
                }
            });
        });
    }

    updateCounts();
    renderPage();
});


  