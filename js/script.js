document.addEventListener('DOMContentLoaded', () => {

  function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
  
    toast.innerHTML = `
      <span>${message}</span>
      <span class="close-btn">&times;</span>
    `;
  
    container.appendChild(toast);
  
    const autoRemove = setTimeout(() => {
      toast.remove();
    }, 3500);
  
    toast.querySelector(".close-btn").addEventListener("click", () => {
      clearTimeout(autoRemove); 
      toast.remove();
    });
  }
  
  
  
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

  const hamburger = document.querySelector(".hamburger-menu");
  const sidebar = document.querySelector(".mobile-sidebar");
  const closeBtnSidebar = document.querySelector(".close-sidebar");

  hamburger.addEventListener("click", () => {
    sidebar.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  closeBtnSidebar.addEventListener("click", () => {
    sidebar.classList.remove("active");
    document.body.style.overflow = "";
  });

  document.querySelectorAll(".sidebar-links a").forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Intersection Observer for scroll animations
  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1 });

  elementsToAnimate.forEach(element => {
    observer.observe(element);
  });

  const swiper = new Swiper('.product-slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    breakpoints: {
      360: {
        slidesPerView: 2,
      },
      480: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 4,
      },
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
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

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  const modal = document.getElementById("productModal");
  const closeBtn = document.querySelector(".close-btn");
  const viewButtons = document.querySelectorAll(".view-btn");

  viewButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const productCard = e.target.closest(".product-card");
      const title = productCard.querySelector("h3").innerText;
      const description = productCard.getAttribute("data-product-description");
      const image = productCard.querySelector("img").src;
      const details = JSON.parse(productCard.getAttribute("data-details"));
      const productId = productCard.getAttribute("data-product-id");

      const originalPriceEl = productCard.querySelector(".original-price");
      const salePriceEl = productCard.querySelector(".sale-price");

      let priceHTML = "";
      if (salePriceEl && originalPriceEl) {
        priceHTML = `<span class="original-price">${originalPriceEl.innerText}</span>
                    <span class="sale-price">${salePriceEl.innerText}</span>`;
      } else if (salePriceEl) {
        priceHTML = `<span class="sale-price">${salePriceEl.innerText}</span>`;
      } else {
        priceHTML = `<span>Contact for Pricing</span>`;
      }


      document.getElementById("modalTitle").innerText = title;
      document.getElementById("modalDescription").innerText = description;
      document.getElementById("modalPrice").innerHTML = priceHTML;
      document.getElementById("modalImage").src = image;

      const detailsList = document.getElementById("modalDetails");
      detailsList.innerHTML = "";
      details.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        detailsList.appendChild(li);
      });
      modal.setAttribute("data-product-id", productId); 
      modal.style.display = "flex";
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  const cartCountEl = document.querySelector(".cart-count");
  const wishlistCountEl = document.querySelector(".wishlist-count");
  const cartButtons = document.querySelectorAll(".cart-btn");
  const wishlistButtons = document.querySelectorAll(".wishlist-btn");
  const modalCartBtn = document.querySelector("#productModal .modal-actions .btn-cta");
  const modalWishlistBtn = document.querySelector("#productModal .modal-actions .btn-subscribe");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  function getProductData(element) {
    return {
      id: element.getAttribute("data-product-id"),
      name: element.getAttribute("data-product-name"),
      price: element.getAttribute("data-product-price"),
      image: element.querySelector("img").src,
      description: element.getAttribute("data-product-description")
    };
  }
  
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }

  function saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
  }

  function updateCartCount() {
    cartCountEl.textContent = cart.length;
    if (cart.length > 0) {
      cartCountEl.classList.add('visible');
    } else {
      cartCountEl.classList.remove('visible');
    }
  }

  function updateWishlistCount() {
    wishlistCountEl.textContent = wishlist.length;
    if (wishlist.length > 0) {
      wishlistCountEl.classList.add('visible');
    } else {
      wishlistCountEl.classList.remove('visible');
    }
  }

  function addItemToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      showToast(`${product.name} is already in your cart!`, "error");
    } else {
      cart.push(product);
      saveCart();
      showToast(`${product.name} has been added to your cart!`, "success");
    }
  }
  
  function addItemToWishlist(product) {
    const existingItem = wishlist.find(item => item.id === product.id);
    if (existingItem) {
      showToast(`${product.name} is already in your wishlist!`, "error");
    } else {
      wishlist.push(product);
      saveWishlist();
      showToast(`${product.name} has been added to your wishlist!`, "success");
    }
  }
  
  cartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const productCard = e.target.closest(".product-card");
      const product = getProductData(productCard);
      addItemToCart(product);
    });
  });

  wishlistButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const productCard = e.target.closest(".product-card");
      const product = getProductData(productCard);
      addItemToWishlist(product);
    });
  });

  modalCartBtn.addEventListener("click", () => {
    const productId = modal.getAttribute("data-product-id");
    const productCard = document.querySelector(`.product-card[data-product-id="${productId}"]`);
    if (productCard) {
      const product = getProductData(productCard);
      addItemToCart(product);
    }
  });

  modalWishlistBtn.addEventListener("click", () => {
    const productId = modal.getAttribute("data-product-id");
    const productCard = document.querySelector(`.product-card[data-product-id="${productId}"]`);
    if (productCard) {
      const product = getProductData(productCard);
      addItemToWishlist(product);
    }
  });

  updateCartCount();
  updateWishlistCount();
});


document.addEventListener("DOMContentLoaded", function () {
  const toggles = document.querySelectorAll("h4[data-toggle='dropdown']");

  toggles.forEach(toggle => {
    toggle.addEventListener("click", function () {
      const parent = this.parentElement;

      if (window.innerWidth <= 768) {
        parent.classList.toggle("open");
      }
    });
  });
});
