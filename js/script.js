(function (global) {
  var dc = {};

  var homeHtml = "snippets/home-snippet.html";
  var allCategoriesUrl = "data/categories.json";
  var categoriesTitleHtml = "snippets/categories-title-snippet.html";
  var categoryHtml = "snippets/category-snippet.html";
  var menuItemsUrl = "data/menu_items.json?category=";
  var menuItemsTitleHtml = "snippets/menu-items-title.html";
  var menuItemHtml = "snippets/menu-item.html";

  // Utility to insert HTML into an element
  function insertHtml(selector, html) {
    document.querySelector(selector).innerHTML = html;
  }

  // Show loading icon
  function showLoading(selector) {
    var html = "<div class='text-center'><img src='images/ajax-loader.gif'></div>";
    insertHtml(selector, html);
  }

  // Replace {{propName}} with propValue
  function insertProperty(string, propName, propValue) {
    var propToReplace = "{{" + propName + "}}";
    return string.replace(new RegExp(propToReplace, "g"), propValue);
  }

  // STEP 0: On page load, show home
  document.addEventListener("DOMContentLoaded", function () {
    showLoading("#main-content");
    $ajaxUtils.sendGetRequest(allCategoriesUrl, function (categories) {
      // STEP 1: Choose a random category short_name
      var randomIndex = Math.floor(Math.random() * categories.length);
      var randomCategoryShortName = categories[randomIndex].short_name;

      // STEP 2: Request home-snippet.html
      $ajaxUtils.sendGetRequest(
        homeHtml,
        function (homeHtmlResponse) {
          // STEP 3: Insert randomCategoryShortName into the snippet
          var homeHtmlToInsert = insertProperty(
            homeHtmlResponse,
            "randomCategoryShortName",
            "'" + randomCategoryShortName + "'" // keep quotes
          );

          // STEP 4: Insert processed HTML into main-content
          insertHtml("#main-content", homeHtmlToInsert);
        },
        false
      );
    });
  });

  // Keep your existing code for loadMenuCategories and loadMenuItems here...

  global.$dc = dc;
})(window);
