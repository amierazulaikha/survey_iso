
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("formSearchInput");
  const formGrid = document.getElementById("formGrid");
  const resultText = document.getElementById("formSearchResult");
  const emptyMessage = document.getElementById("formSearchEmpty");
  const folderCrumb = document.getElementById("folderCrumb");

  if (!searchInput || !formGrid) return;

  function filterForms() {
    const keyword = searchInput.value.trim().toLowerCase();

    // Get all form cards in the current folder
    const formCards = formGrid.querySelectorAll(".form-card");

    let visibleCount = 0;

    formCards.forEach(function (card) {
      const formText = card.textContent.toLowerCase();
      const matches = formText.includes(keyword);

      card.classList.toggle("hidden", !matches);

      if (matches) {
        visibleCount++;
      }
    });

    // Update result count
    if (resultText) {
      if (keyword === "") {
        resultText.textContent = formCards.length + " forms available";
      } else {
        resultText.textContent =
          visibleCount + " of " + formCards.length + " forms found";
      }
    }

    // Show empty message if no forms match
    if (emptyMessage) {
      emptyMessage.classList.toggle("hidden", visibleCount > 0);
    }
  }

  // Search while user types
  searchInput.addEventListener("input", filterForms);

  // Reset search when user opens another folder
  if (folderCrumb) {
    const folderObserver = new MutationObserver(function () {
      searchInput.value = "";
      filterForms();
    });

    folderObserver.observe(folderCrumb, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  // Watch for form cards added dynamically by core.js
  const formObserver = new MutationObserver(function () {
    filterForms();
  });

  formObserver.observe(formGrid, {
    childList: true,
    subtree: true
  });

  // Initial search state
  filterForms();
});
