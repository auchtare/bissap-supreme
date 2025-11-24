(() => {
  const instaUser = "aissa_.brt"; 

  document.querySelectorAll(".btn-variants").forEach(btn => {
    const dmBtn = document.createElement("a");
    dmBtn.className = "btn-dm-insta";
    dmBtn.textContent = "DM Instagram";
    dmBtn.style.display = "none";
    dmBtn.target = "_blank";
    dmBtn.rel = "noopener";
    dmBtn.href = `https://www.instagram.com/${instaUser}`;

    btn.insertAdjacentElement("afterend", dmBtn);

    btn.addEventListener("click", () => {
      dmBtn.style.display =
        dmBtn.style.display === "none" ? "inline-block" : "none";
    });
  });
})();
;

document.addEventListener("DOMContentLoaded", () => {
  const productsContainer = document.querySelector(".products-grid, .products");
  const products = Array.from(document.querySelectorAll(".product-card"));
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");

  let originalOrder = [...products];

 
  function displayProducts(list) {
    productsContainer.innerHTML = "";
    list.forEach(p => productsContainer.appendChild(p));
  }

 
  searchInput?.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase().trim();

    const filtered = products.filter(product => {
      const title = product.querySelector(".product-title")?.textContent.toLowerCase() || "";
      const desc = product.querySelector(".product-desc")?.textContent.toLowerCase() || "";
      return title.includes(term) || desc.includes(term);
    });

    displayProducts(filtered);
  });

  
  sortSelect?.addEventListener("change", () => {
    const value = sortSelect.value;

    if (value === "popular") {
      displayProducts(originalOrder);
      return;
    }

    const sorted = [...products].sort((a, b) => {
      const pA = parseFloat(a.querySelector(".price").textContent.replace("€", "").replace(",", "."));
      const pB = parseFloat(b.querySelector(".price").textContent.replace("€", "").replace(",", "."));

      return value === "price-asc" ? pA - pB : pB - pA;
    });

    displayProducts(sorted);
  });
});
