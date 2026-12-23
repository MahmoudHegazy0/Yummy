let rowData = document.getElementById("rowData");
let searchContainer = document.getElementById("searchContainer");
let submitBtn;

document.getElementById("show").addEventListener("click", function () {
  showSearchInputs();
});
document.getElementById("get").addEventListener("click", function () {
  getCategories();
});
document.getElementById("getar").addEventListener("click", function () {
  getArea();
});
document.getElementById("getin").addEventListener("click", function () {
  getIngredients();
});
document.getElementById("showco").addEventListener("click", function () {
  showContacts();
});

$(document).ready(() => {
  searchByName("").finally(() => {
    $(".loading-screen").fadeOut(500);
    $("body").css("overflow", "visible");
  });
});

function openSideNav() {
  $(".side-nav-menu").animate({ left: 0 }, 420);
  $(".open-close-icon").removeClass("fa-align-justify").addClass("fa-x");
  for (let i = 0; i < 5; i++) {
    $(".links li").eq(i).animate({ top: 0 }, (i + 4) * 90);
  }
}

function closeSideNav() {
  let boxWidth = $(".side-nav-menu .nav-tab").outerWidth();
  $(".side-nav-menu").animate({ left: -boxWidth }, 420);
  $(".open-close-icon").addClass("fa-align-justify").removeClass("fa-x");
  $(".links li").animate({ top: 300 }, 420);
}

closeSideNav();
$(".side-nav-menu .sidebar-toggle-btn").click(() => {
  if ($(".side-nav-menu").css("left") == "0px") {
    closeSideNav();
  } else {
    openSideNav();
  }
});

function displayMeals(arr) {
  if (!arr || arr.length === 0) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-secondary"><h4>No meals found.</h4></div>`;
    return;
  }

  let cartona = "";
  for (let i = 0; i < arr.length; i++) {
    const thumb = arr[i].strMealThumb || "img/logo (1).png";
    const categoryBadge = arr[i].strCategory
      ? `<span class="meal-badge">${arr[i].strCategory}</span>`
      : "";
    cartona += `
      <div class="col-sm-6 col-md-4 col-lg-3">
        <div onclick="getMealDetails('${arr[i].idMeal}')" class="meal position-relative overflow-hidden cursor-pointer">
          ${categoryBadge}
          <div class="position-relative overflow-hidden">
            <img class="w-100" src="${thumb}" alt="${arr[i].strMeal}" loading="lazy" onerror="this.src='img/logo (1).png'">
            <div class="meal-layer position-absolute d-flex flex-column justify-content-end p-3">
              <h3>${arr[i].strMeal}</h3>
              <p class="mb-0 text-amber"><i class="fa-solid fa-arrow-right me-1"></i> View Recipe</p>
            </div>
          </div>
          <div class="meal-footer-bar">
            <span class="meal-footer-title">${arr[i].strMeal}</span>
            <i class="fa-solid fa-utensils text-amber"></i>
          </div>
        </div>
      </div>
    `;
  }

  rowData.innerHTML = cartona;
}

async function getCategories() {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);
  searchContainer.innerHTML = "";

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    response = await response.json();
    displayCategories(response.categories || []);
  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-danger"><h4>Failed to load categories.</h4></div>`;
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

function displayCategories(arr) {
  let cartona = "";
  for (let i = 0; i < arr.length; i++) {
    const desc = (arr[i].strCategoryDescription || "").split(" ").slice(0, 18).join(" ");
    cartona += `
      <div class="col-sm-6 col-md-4 col-lg-3">
        <div onclick="getCategoryMeals('${arr[i].strCategory}')" class="meal position-relative overflow-hidden cursor-pointer">
          <div class="position-relative overflow-hidden">
            <img class="w-100" src="${arr[i].strCategoryThumb}" alt="${arr[i].strCategory}">
            <div class="meal-layer position-absolute d-flex flex-column justify-content-end p-3">
              <h3>${arr[i].strCategory}</h3>
              <p class="mb-0">${desc}</p>
            </div>
          </div>
          <div class="meal-footer-bar">
            <span class="meal-footer-title">${arr[i].strCategory}</span>
            <i class="fa-solid fa-layer-group text-amber"></i>
          </div>
        </div>
      </div>
    `;
  }
  rowData.innerHTML = cartona;
}

async function getArea() {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);
  searchContainer.innerHTML = "";

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    response = await response.json();
    displayArea(response.meals || []);
  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-danger"><h4>Failed to load areas.</h4></div>`;
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

function displayArea(arr) {
  let cartona = "";
  for (let i = 0; i < arr.length; i++) {
    cartona += `
      <div class="col-6 col-md-4 col-lg-3">
        <div onclick="getAreaMeals('${arr[i].strArea}')" class="feature-tile text-center cursor-pointer">
          <i class="fa-solid fa-earth-americas fa-2x"></i>
          <h3>${arr[i].strArea}</h3>
          <p>Explore dishes</p>
        </div>
      </div>
    `;
  }
  rowData.innerHTML = cartona;
}

async function getIngredients() {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);
  searchContainer.innerHTML = "";

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    response = await response.json();
    displayIngredients((response.meals || []).slice(0, 20));
  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-danger"><h4>Failed to load ingredients.</h4></div>`;
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

function displayIngredients(arr) {
  let cartona = "";
  for (let i = 0; i < arr.length; i++) {
    const desc = (arr[i].strDescription || "").split(" ").slice(0, 16).join(" ");
    cartona += `
      <div class="col-sm-6 col-md-4 col-lg-3">
        <div onclick="getIngredientsMeals('${arr[i].strIngredient}')" class="feature-tile text-center cursor-pointer">
          <i class="fa-solid fa-drumstick-bite fa-2x"></i>
          <h3>${arr[i].strIngredient}</h3>
          <p>${desc || "Explore recipes using this ingredient"}</p>
        </div>
      </div>
    `;
  }
  rowData.innerHTML = cartona;
}

async function getCategoryMeals(category) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`);
    response = await response.json();
    displayMeals((response.meals || []).slice(0, 20));
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

async function getAreaMeals(area) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(area)}`);
    response = await response.json();
    displayMeals((response.meals || []).slice(0, 20));
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

async function getIngredientsMeals(ingredients) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredients)}`);
    response = await response.json();
    displayMeals((response.meals || []).slice(0, 20));
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

async function getMealDetails(mealID) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);
  searchContainer.innerHTML = "";

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(mealID)}`);
    response = await response.json();
    if (response.meals && response.meals[0]) {
      displayMealDetails(response.meals[0]);
    } else {
      displayMeals([]);
    }
  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-danger"><h4>Failed to load meal details.</h4></div>`;
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

function displayMealDetails(meal) {
  searchContainer.innerHTML = "";

  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `<li class="details-chip m-1">${meal[`strMeasure${i}`] || ""} ${meal[`strIngredient${i}`]}</li>`;
    }
  }

  let tags = meal.strTags ? meal.strTags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  let tagsStr = tags.map((t) => `<li class="details-chip details-chip-gold m-1">${t}</li>`).join("");

  const sourceBtn = meal.strSource
    ? `<a target="_blank" rel="noreferrer" href="${meal.strSource}" class="btn-gold text-decoration-none d-inline-flex align-items-center gap-1"><i class="fa-solid fa-link"></i> Source</a>`
    : "";
  const youtubeBtn = meal.strYoutube
    ? `<a target="_blank" rel="noreferrer" href="${meal.strYoutube}" class="btn btn-danger rounded-3 px-3 py-2 d-inline-flex align-items-center gap-1"><i class="fa-brands fa-youtube"></i> YouTube</a>`
    : "";

  let cartona = `
    <div class="col-12">
      <div class="details-panel">
        <div class="row g-4 align-items-start">
          <div class="col-md-4">
            <img class="w-100 rounded-4 shadow" src="${meal.strMealThumb || "img/logo (1).png"}" alt="${meal.strMeal}">
            <h2 class="mt-3 mb-2" style="font-family:'Playfair Display',serif;">${meal.strMeal}</h2>
            <div class="d-flex flex-wrap gap-2 mt-2">
              <span class="details-chip details-chip-gold"><i class="fa-solid fa-earth-americas me-1"></i> ${meal.strArea || "N/A"}</span>
              <span class="details-chip"><i class="fa-solid fa-layer-group me-1"></i> ${meal.strCategory || "N/A"}</span>
            </div>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <button type="button" class="btn-glass" onclick="searchByName('')">
                <i class="fa-solid fa-arrow-left me-1"></i> Back
              </button>
              ${sourceBtn}
              ${youtubeBtn}
            </div>
          </div>
          <div class="col-md-8">
            <h4 class="text-amber mb-2">Instructions</h4>
            <p class="text-light opacity-75" style="line-height:1.75;">${meal.strInstructions || ""}</p>
            <h5 class="text-amber mt-4 mb-2">Ingredients</h5>
            <ul class="list-unstyled d-flex flex-wrap mb-3">
              ${ingredients}
            </ul>
            ${tagsStr ? `<h5 class="text-amber mt-3 mb-2">Tags</h5><ul class="list-unstyled d-flex flex-wrap mb-0">${tagsStr}</ul>` : ""}
          </div>
        </div>
      </div>
    </div>`;

  rowData.innerHTML = cartona;
}

function showSearchInputs() {
  closeSideNav();
  searchContainer.innerHTML = `
    <div class="row py-4 g-3">
      <div class="col-md-6">
        <input oninput="searchByName(this.value)" class="form-control" type="text" placeholder="Search by meal name (e.g. Pasta, Chicken)...">
      </div>
      <div class="col-md-6">
        <input oninput="searchByFLetter(this.value)" maxlength="1" class="form-control" type="text" placeholder="Search by first letter (e.g. A, B, C)...">
      </div>
    </div>`;
  rowData.innerHTML = "";
}

async function searchByName(term) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`);
    response = await response.json();
    displayMeals(response.meals || []);
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

async function searchByFLetter(term) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(250);

  if (term == "") term = "a";
  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${encodeURIComponent(term)}`);
    response = await response.json();
    displayMeals(response.meals || []);
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(250);
  }
}

function showContacts() {
  closeSideNav();
  searchContainer.innerHTML = "";
  rowData.innerHTML = `<div class="contact py-5 d-flex justify-content-center align-items-center">
    <div class="details-panel w-100" style="max-width:780px;">
        <h3 class="mb-4 text-center" style="font-family:'Playfair Display',serif;">Get In <span class="text-amber">Touch</span></h3>
        <div class="row g-3">
            <div class="col-md-6">
                <input id="nameInput" onkeyup="inputsValidation()" type="text" class="form-control" placeholder="Enter Your Name">
                <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Special characters and numbers not allowed
                </div>
            </div>
            <div class="col-md-6">
                <input id="emailInput" onkeyup="inputsValidation()" type="email" class="form-control" placeholder="Enter Your Email">
                <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Email not valid *example@domain.com
                </div>
            </div>
            <div class="col-md-6">
                <input id="phoneInput" onkeyup="inputsValidation()" type="text" class="form-control" placeholder="Enter Your Phone">
                <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid Phone Number
                </div>
            </div>
            <div class="col-md-6">
                <input id="ageInput" onkeyup="inputsValidation()" type="number" class="form-control" placeholder="Enter Your Age">
                <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid age
                </div>
            </div>
            <div class="col-md-6">
                <input id="passwordInput" onkeyup="inputsValidation()" type="password" class="form-control" placeholder="Enter Your Password">
                <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Minimum 8 characters, at least one letter and one number
                </div>
            </div>
            <div class="col-md-6">
                <input id="repasswordInput" onkeyup="inputsValidation()" type="password" class="form-control" placeholder="Repassword">
                <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Passwords do not match
                </div>
            </div>
        </div>
        <div class="text-center mt-4">
          <button id="submitBtn" disabled class="btn-gold px-4 py-2">Submit</button>
        </div>
    </div>
</div>`;
  submitBtn = document.getElementById("submitBtn");

  document.getElementById("nameInput").addEventListener("focus", () => {
    nameInputTouched = true;
  });
  document.getElementById("emailInput").addEventListener("focus", () => {
    emailInputTouched = true;
  });
  document.getElementById("phoneInput").addEventListener("focus", () => {
    phoneInputTouched = true;
  });
  document.getElementById("ageInput").addEventListener("focus", () => {
    ageInputTouched = true;
  });
  document.getElementById("passwordInput").addEventListener("focus", () => {
    passwordInputTouched = true;
  });
  document.getElementById("repasswordInput").addEventListener("focus", () => {
    repasswordInputTouched = true;
  });
}

let nameInputTouched = false;
let emailInputTouched = false;
let phoneInputTouched = false;
let ageInputTouched = false;
let passwordInputTouched = false;
let repasswordInputTouched = false;

function inputsValidation() {
  if (nameInputTouched) {
    if (nameValidation()) {
      document.getElementById("nameAlert").classList.replace("d-block", "d-none");
    } else {
      document.getElementById("nameAlert").classList.replace("d-none", "d-block");
    }
  }
  if (emailInputTouched) {
    if (emailValidation()) {
      document.getElementById("emailAlert").classList.replace("d-block", "d-none");
    } else {
      document.getElementById("emailAlert").classList.replace("d-none", "d-block");
    }
  }
  if (phoneInputTouched) {
    if (phoneValidation()) {
      document.getElementById("phoneAlert").classList.replace("d-block", "d-none");
    } else {
      document.getElementById("phoneAlert").classList.replace("d-none", "d-block");
    }
  }
  if (ageInputTouched) {
    if (ageValidation()) {
      document.getElementById("ageAlert").classList.replace("d-block", "d-none");
    } else {
      document.getElementById("ageAlert").classList.replace("d-none", "d-block");
    }
  }
  if (passwordInputTouched) {
    if (passwordValidation()) {
      document.getElementById("passwordAlert").classList.replace("d-block", "d-none");
    } else {
      document.getElementById("passwordAlert").classList.replace("d-none", "d-block");
    }
  }
  if (repasswordInputTouched) {
    if (repasswordValidation()) {
      document.getElementById("repasswordAlert").classList.replace("d-block", "d-none");
    } else {
      document.getElementById("repasswordAlert").classList.replace("d-none", "d-block");
    }
  }

  if (
    nameValidation() &&
    emailValidation() &&
    phoneValidation() &&
    ageValidation() &&
    passwordValidation() &&
    repasswordValidation()
  ) {
    submitBtn.removeAttribute("disabled");
  } else {
    submitBtn.setAttribute("disabled", true);
  }
}

function nameValidation() {
  return /^[a-zA-Z ]+$/.test(document.getElementById("nameInput").value);
}

function emailValidation() {
  return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    document.getElementById("emailInput").value
  );
}

function phoneValidation() {
  return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(
    document.getElementById("phoneInput").value
  );
}

function ageValidation() {
  return /^(0?[1-9]|[1-9][0-9]|[1][1-9][1-9]|200)$/.test(
    document.getElementById("ageInput").value
  );
}

function passwordValidation() {
  return /^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/.test(
    document.getElementById("passwordInput").value
  );
}

function repasswordValidation() {
  return (
    document.getElementById("repasswordInput").value ==
    document.getElementById("passwordInput").value
  );
}
