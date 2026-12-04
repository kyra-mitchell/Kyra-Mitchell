//KYRA MITCHELL RECIPE BOOK P4

// Global variables
let currentCategory = "All Recipes";
let selectedRecipe = "";

// Array that holds all the recipes
const recipes = [

    // Appetizers
    {
        name: "Cheese Dip",
        category: "Appetizers",
        ingredients: [
            "2 cups cheddar cheese",
            "1 cup milk",
            "2 tbsp butter",
            "2 tbsp flour"
        ],
        instructions: "Melt the butter in a saucepan. Stir in flour and slowly add milk. Add the cheese and stir until melted and smooth."
    },

    {
        name: "Garlic Bread",
        category: "Appetizers",
        ingredients: [
            "1 loaf French bread",
            "1/2 cup butter",
            "4 cloves garlic",
            "2 tbsp parsley"
        ],
        instructions: "Mix softened butter, minced garlic, and parsley. Spread onto sliced bread and bake at 375°F for 10-15 minutes."
    },

    {
        name: "Bruschetta",
        category: "Appetizers",
        ingredients: [
            "1 baguette",
            "4 tomatoes",
            "2 cloves garlic",
            "Fresh basil",
            "2 tbsp olive oil",
            "Salt and pepper"
        ],
        instructions: "Dice the tomatoes and mix with garlic, basil, olive oil, salt, and pepper. Toast the baguette slices and top with the tomato mixture."
    },

    {
        name: "Spinach Artichoke Dip",
        category: "Appetizers",
        ingredients: [
            "1 cup spinach",
            "1 cup artichoke hearts",
            "8 oz cream cheese",
            "1/2 cup sour cream",
            "1 cup mozzarella cheese",
            "2 cloves garlic"
        ],
        instructions: "Mix all ingredients in a bowl. Transfer to a baking dish and bake at 350°F for 25 minutes or until bubbly."
    },

    {
        name: "Stuffed Mushrooms",
        category: "Appetizers",
        ingredients: [
            "12 mushrooms",
            "1/2 cup breadcrumbs",
            "1/2 cup parmesan cheese",
            "2 cloves garlic",
            "2 tbsp olive oil"
        ],
        instructions: "Remove the mushroom stems. Mix breadcrumbs, parmesan, garlic, and olive oil. Fill the mushroom caps and bake at 375°F for 20 minutes."
    },

    // Entrees
    {
        name: "Chicken Alfredo",
        category: "Entrees",
        ingredients: [
            "2 chicken breasts",
            "8 oz fettuccine",
            "1 cup heavy cream",
            "2 tbsp butter",
            "1 cup parmesan cheese",
            "2 cloves garlic"
        ],
        instructions: "Cook the pasta according to the package. Season and cook the chicken until it reaches 165°F. Melt butter with garlic, add cream and parmesan, and stir until smooth. Combine with the pasta and sliced chicken."
    },

    {
        name: "Chowder",
        category: "Entrees",
        ingredients: [
            "3 potatoes",
            "2 cups corn",
            "1 onion",
            "2 cups vegetable broth",
            "1 cup heavy cream",
            "2 tbsp butter"
        ],
        instructions: "Cook the onion in butter. Add diced potatoes, corn, and broth. Simmer until the potatoes are tender. Stir in cream and cook until slightly thickened."
    },

    {
        name: "Steak Rice Bowl",
        category: "Entrees",
        ingredients: [
            "1 lb steak",
            "1 cup rice",
            "1 bell pepper",
            "1 avocado",
            "1/2 cup corn",
            "2 tbsp olive oil"
        ],
        instructions: "Cook the rice according to the package. Season and cook the steak to at least 145°F and let it rest for 3 minutes. Saute the bell pepper and corn. Assemble the bowl with rice, sliced steak, vegetables, and avocado."
    },

    {
        name: "Chicken Tacos",
        category: "Entrees",
        ingredients: [
            "2 chicken breasts",
            "6 tortillas",
            "1 avocado",
            "1 tomato",
            "1/2 cup shredded cheese",
            "Taco seasoning"
        ],
        instructions: "Season the chicken and cook until it reaches 165°F. Slice or shred the chicken. Warm the tortillas and fill with chicken, avocado, tomato, and cheese."
    },

    {
        name: "Pesto Pasta",
        category: "Entrees",
        ingredients: [
            "8 oz pasta",
            "1/2 cup pesto",
            "1 cup cherry tomatoes",
            "1/2 cup parmesan cheese",
            "1 tbsp olive oil"
        ],
        instructions: "Cook the pasta according to the package. Drain and toss with pesto and olive oil. Add sliced cherry tomatoes and top with parmesan cheese."
    },

    // Desserts
    {
        name: "Chocolate Chip Cookies",
        category: "Desserts",
        ingredients: [
            "2 1/4 cups flour",
            "1 cup butter",
            "3/4 cup sugar",
            "3/4 cup brown sugar",
            "2 eggs",
            "1 tsp vanilla extract",
            "1 tsp baking soda",
            "1/2 tsp salt",
            "2 cups chocolate chips"
        ],
        instructions: "Preheat the oven to 350°F. Mix softened butter and sugars. Add eggs and vanilla. Stir in flour, baking soda, and salt. Fold in chocolate chips. Form dough balls and bake for 10-12 minutes."
    },

    {
        name: "Brownies",
        category: "Desserts",
        ingredients: [
            "1/2 cup butter",
            "1 cup sugar",
            "2 eggs",
            "1/2 cup flour",
            "1/3 cup cocoa powder",
            "1 tsp vanilla extract",
            "1/4 tsp salt"
        ],
        instructions: "Preheat the oven to 350°F. Mix melted butter, sugar, eggs, and vanilla. Stir in flour, cocoa powder, and salt. Pour into a greased 8-inch square baking dish and bake for 20-25 minutes."
    },

    {
        name: "Lemon Bars",
        category: "Desserts",
        ingredients: [
            "1 1/4 cups flour",
            "1/2 cup butter",
            "1 1/4 cups sugar",
            "2 eggs",
            "1/4 cup lemon juice"
        ],
        instructions: "Mix 1 cup flour, softened butter, and 1/4 cup sugar to form the crust. Press into an 8-inch square pan and bake at 350°F for 15 minutes. Mix eggs, remaining sugar, remaining flour, and lemon juice. Pour over the crust and bake for another 20-25 minutes."
    },

    {
        name: "Banana Bread",
        category: "Desserts",
        ingredients: [
            "3 ripe bananas",
            "1/3 cup butter",
            "3/4 cup sugar",
            "1 egg",
            "1 1/2 cups flour",
            "1 tsp baking soda",
            "1 tsp vanilla extract"
        ],
        instructions: "Preheat the oven to 350°F. Mash the bananas and mix with melted butter, sugar, egg, and vanilla. Stir in flour and baking soda. Pour into a greased loaf pan and bake for 50-60 minutes."
    },

    {
        name: "Cinnamon Rolls",
        category: "Desserts",
        ingredients: [
            "1 sheet refrigerated crescent dough",
            "3 tbsp butter",
            "1/4 cup brown sugar",
            "1 tbsp cinnamon",
            "1/2 cup powdered sugar",
            "1 tbsp milk"
        ],
        instructions: "Roll out the dough and spread with softened butter. Sprinkle with brown sugar and cinnamon. Roll up the dough and cut into slices. Bake at 375°F for 12-15 minutes. Mix powdered sugar and milk to make icing."
    }
];


// Getting DOM elements
const searchInput = document.getElementById("searchInput");
const sortSelection = document.getElementById("sortSelection");
const recipeList = document.getElementById("recipeList");
const recipeTitle = document.getElementById("recipeTitle");
const ingredientsList = document.getElementById("ingredientsList");
const instructions = document.getElementById("instructions");


// Finds recipes that match the search
// Fruitful function
function filterRecipes() {

    let search = searchInput.value.toLowerCase().trim();
    let matchingRecipes = [];

    // Loop through recipes
    for (let i = 0; i < recipes.length; i++) {

        let recipe = recipes[i];

        // Check the category
        let categoryMatch = currentCategory === "All Recipes" ||
                            recipe.category === currentCategory;

        // Check the recipe name
        let nameMatch = recipe.name.toLowerCase().includes(search);

        // Check the ingredients
        let ingredientMatch = false;

        for (let j = 0; j < recipe.ingredients.length; j++) {

            if (recipe.ingredients[j].toLowerCase().includes(search)) {
                ingredientMatch = true;
            }
        }

        // Add recipe if it matches
        if (categoryMatch && (nameMatch || ingredientMatch)) {
            matchingRecipes.push(recipe);
        }
    }

    return matchingRecipes;
}


// Sorts recipes by name
function sortRecipes(recipeArray) {

    recipeArray.sort(function(a, b) {

        if (a.name > b.name) {
            return 1;
        } else if (a.name < b.name) {
            return -1;
        } else {
            return 0;
        }
    });

    // Reverse if Z-A is selected
    if (sortSelection.value === "za") {
        recipeArray.reverse();
    }

    return recipeArray;
}


// Shows recipes on the left side
// Function with no return value
function displayRecipes() {

    let matchingRecipes = filterRecipes();
    matchingRecipes = sortRecipes(matchingRecipes);

    // Clear old list and recipe info
    recipeList.innerHTML = "";
    recipeTitle.textContent = "Select a Recipe";
    ingredientsList.innerHTML = "";
    instructions.textContent = "";

    // If no recipes match
    if (matchingRecipes.length === 0) {
        recipeList.textContent = "No recipes found.";
        selectedRecipe = "";
    }

    // Make a button for each recipe
    for (let i = 0; i < matchingRecipes.length; i++) {

        let recipe = matchingRecipes[i];
        let recipeButton = document.createElement("button");

        recipeButton.textContent = recipe.name;
        recipeButton.className = "recipe-name";

        // Highlight selected recipe
        if (recipe.name === selectedRecipe) {
            recipeButton.classList.add("selected");
            displayRecipeDetails(recipe);
        }

        // Change recipe when clicked
        recipeButton.onclick = function() {
            selectedRecipe = recipe.name;
            displayRecipes();
        };

        recipeList.appendChild(recipeButton);
    }
}


// Shows the info for the selected recipe
function displayRecipeDetails(recipe) {

    recipeTitle.textContent = recipe.name;

    // Clear old ingredients
    ingredientsList.innerHTML = "";

    // Loop through ingredients
    for (let i = 0; i < recipe.ingredients.length; i++) {

        let ingredient = document.createElement("li");

        ingredient.textContent = recipe.ingredients[i];

        ingredientsList.appendChild(ingredient);
    }

    instructions.textContent = recipe.instructions;
}


// Changes the category
function selectCategory(category, button) {

    currentCategory = category;
    selectedRecipe = "";

    // Get all the tabs
    let tabs = document.querySelectorAll(".tab");

    // Remove highlight from other tabs
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    // Highlight the tab that was clicked
    button.classList.add("active");

    displayRecipes();
}


// Searches for recipes
function searchRecipes() {

    selectedRecipe = "";

    displayRecipes();
}


// Clears the search bar
function clearSearch() {

    searchInput.value = "";
    selectedRecipe = "";

    displayRecipes();
}


// Show recipes when page loads
displayRecipes();