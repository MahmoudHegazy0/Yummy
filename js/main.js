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
  $(".side-nav-menu").animate({ left: 0 }, 500);
  $(".open-close-icon").removeClass("fa-align-justify").addClass("fa-x");
  for (let i = 0; i < 5; i++) {
    $(".links li").eq(i).animate({ top: 0 }, (i + 5) * 100);
  }
}

function closeSideNav() {
  let boxWidth = $(".side-nav-menu .nav-tab").outerWidth();
  $(".side-nav-menu").animate({ left: -boxWidth }, 500);
  $(".open-close-icon").addClass("fa-align-justify").removeClass("fa-x");
  $(".links li").animate({ top: 300 }, 500);
}

closeSideNav();
$(".side-nav-menu i.open-close-icon").click(() => {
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
    cartona += `
      <div class="col-md-3">
        <div onclick="getMealDetails('${arr[i].idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
          <img class="w-100" src="${thumb}" alt="${arr[i].strMeal}" loading="lazy" onerror="this.src='img/logo (1).png'">
          <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
            <h3>${arr[i].strMeal}</h3>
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
  $(".inner-loading-screen").fadeIn(300);
  searchContainer.innerHTML = "";

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    response = await response.json();
    displayCategories(response.categories || []);
  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-danger"><h4>Failed to load categories.</h4></div>`;
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

function displayCategories(arr) {
  let cartona = "";
  for (let i = 0; i < arr.length; i++) {
    const desc = (arr[i].strCategoryDescription || "").split(" ").slice(0, 20).join(" ");
    cartona += `
      <div class="col-md-3">
        <div onclick="getCategoryMeals('${arr[i].strCategory}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
          <img class="w-100" src="${arr[i].strCategoryThumb}" alt="${arr[i].strCategory}">
          <div class="meal-layer position-absolute text-center text-black p-2">
            <h3>${arr[i].strCategory}</h3>
            <p>${desc}</p>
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
  $(".inner-loading-screen").fadeIn(300);
  searchContainer.innerHTML = "";

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    response = await response.json();
    displayArea(response.meals || []);
  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-danger"><h4>Failed to load areas.</h4></div>`;
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

function displayArea(arr) {
  let cartona = "";
  for (let i = 0; i < arr.length; i++) {
    cartona += `
      <div class="col-md-3">
        <div onclick="getAreaMeals('${arr[i].strArea}')" class="rounded-2 text-center cursor-pointer">
          <i class="fa-solid fa-house-laptop fa-4x"></i>
          <h3>${arr[i].strArea}</h3>
        </div>
      </div>
    `;
  }
  rowData.innerHTML = cartona;
}

async function getIngredients() {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(300);
  searchContainer.innerHTML = "";

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    response = await response.json();
    displayIngredients((response.meals || []).slice(0, 20));
  } catch (err) {
    rowData.innerHTML = `<div class="col-12 text-center py-5 text-danger"><h4>Failed to load ingredients.</h4></div>`;
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

function displayIngredients(arr) {
  let cartona = "";
  for (let i = 0; i < arr.length; i++) {
    const desc = (arr[i].strDescription || "").split(" ").slice(0, 20).join(" ");
    cartona += `
      <div class="col-md-3">
        <div onclick="getIngredientsMeals('${arr[i].strIngredient}')" class="rounded-2 text-center cursor-pointer">
          <i class="fa-solid fa-drumstick-bite fa-4x"></i>
          <h3>${arr[i].strIngredient}</h3>
          <p>${desc}</p>
        </div>
      </div>
    `;
  }
  rowData.innerHTML = cartona;
}

async function getCategoryMeals(category) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(300);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`);
    response = await response.json();
    displayMeals((response.meals || []).slice(0, 20));
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

async function getAreaMeals(area) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(300);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(area)}`);
    response = await response.json();
    displayMeals((response.meals || []).slice(0, 20));
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

async function getIngredientsMeals(ingredients) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(300);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredients)}`);
    response = await response.json();
    displayMeals((response.meals || []).slice(0, 20));
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

async function getMealDetails(mealID) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(300);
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
    $(".inner-loading-screen").fadeOut(300);
  }
}

function displayMealDetails(meal) {
  searchContainer.innerHTML = "";

  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`] || ""} ${meal[`strIngredient${i}`]}</li>`;
    }
  }

  let tags = meal.strTags ? meal.strTags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  let tagsStr = tags.map((t) => `<li class="alert alert-danger m-2 p-1">${t}</li>`).join("");

  const sourceBtn = meal.strSource
    ? `<a target="_blank" rel="noreferrer" href="${meal.strSource}" class="btn btn-success me-2">Source</a>`
    : "";
  const youtubeBtn = meal.strYoutube
    ? `<a target="_blank" rel="noreferrer" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>`
    : "";

  let cartona = `
    <div class="col-md-4">
      <img class="w-100 rounded-3" src="${meal.strMealThumb || "img/logo (1).png"}" alt="${meal.strMeal}">
      <h2 class="mt-3">${meal.strMeal}</h2>
    </div>
    <div class="col-md-8">
      <h2>Instructions</h2>
      <p>${meal.strInstructions || ""}</p>
      <h3><span class="fw-bolder">Area : </span>${meal.strArea || "N/A"}</h3>
      <h3><span class="fw-bolder">Category : </span>${meal.strCategory || "N/A"}</h3>
      <h3>Recipes :</h3>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
        ${ingredients}
      </ul>
      ${tagsStr ? `<h3>Tags :</h3><ul class="list-unstyled d-flex g-3 flex-wrap">${tagsStr}</ul>` : ""}
      <div class="mt-3">
        ${sourceBtn}
        ${youtubeBtn}
      </div>
    </div>`;

  rowData.innerHTML = cartona;
}

function showSearchInputs() {
  closeSideNav();
  searchContainer.innerHTML = `
    <div class="row py-4 g-3">
      <div class="col-md-6">
        <input oninput="searchByName(this.value)" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
      </div>
      <div class="col-md-6">
        <input oninput="searchByFLetter(this.value)" maxlength="1" class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
      </div>
    </div>`;
  rowData.innerHTML = "";
}

async function searchByName(term) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(300);

  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`);
    response = await response.json();
    displayMeals(response.meals || []);
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

async function searchByFLetter(term) {
  closeSideNav();
  rowData.innerHTML = "";
  $(".inner-loading-screen").fadeIn(300);

  if (term == "") term = "a";
  try {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${encodeURIComponent(term)}`);
    response = await response.json();
    displayMeals(response.meals || []);
  } catch (err) {
    displayMeals([]);
  } finally {
    $(".inner-loading-screen").fadeOut(300);
  }
}

function showContacts() {
  closeSideNav();
  searchContainer.innerHTML = "";
  rowData.innerHTML = `<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
    <div class="container w-75 text-center">
        <div class="row g-4">
            <div class="col-md-6">
                <input id="nameInput" onkeyup="inputsValidation()" type="text" class="form-control" placeholder="Enter Your Name">
                <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Special characters and numbers not allowed
                </div>
            </div>
            <div class="col-md-6">
                <input id="emailInput" onkeyup="inputsValidation()" type="email" class="form-control " placeholder="Enter Your Email">
                <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Email not valid *exemple@yyy.zzz
                </div>
            </div>
            <div class="col-md-6">
                <input id="phoneInput" onkeyup="inputsValidation()" type="text" class="form-control " placeholder="Enter Your Phone">
                <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid Phone Number
                </div>
            </div>
            <div class="col-md-6">
                <input id="ageInput" onkeyup="inputsValidation()" type="number" class="form-control " placeholder="Enter Your Age">
                <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid age
                </div>
            </div>
            <div class="col-md-6">
                <input  id="passwordInput" onkeyup="inputsValidation()" type="password" class="form-control " placeholder="Enter Your Password">
                <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid password *Minimum eight characters, at least one letter and one number:*
                </div>
            </div>
            <div class="col-md-6">
                <input  id="repasswordInput" onkeyup="inputsValidation()" type="password" class="form-control " placeholder="Repassword">
                <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid repassword 
                </div>
            </div>
        </div>
        <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3">Submit</button>
    </div>
</div> `;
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
