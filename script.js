const recipeForm = document.getElementById('recipe-form');
const nameInput = document.getElementById('recipe-name');
const descriptionInput = document.getElementById('recipe-description');
const recipeList = document.getElementById('recipe-list');

const recipes = [
  {
    name: 'Avocado Toast',
    description: 'Creamy avocado smash on toasted sourdough with a squeeze of lemon and flaky salt.',
    favorite: true,
  },
  {
    name: 'Berry Yogurt Parfait',
    description: 'Layers of vanilla yogurt, granola, and fresh berries for a bright breakfast treat.',
    favorite: false,
  },
  {
    name: 'Spiced Chickpea Stew',
    description: 'A cozy one-pot stew with chickpeas, tomatoes, and warming spices ready in 25 minutes.',
    favorite: false,
  },
];

function sortRecipes() {
  recipes.sort((a, b) => Number(b.favorite) - Number(a.favorite));
}

function renderRecipes() {
  recipeList.innerHTML = '';

  if (recipes.length === 0) {
    recipeList.innerHTML = '<div class="empty-state">No recipes yet. Add one using the form above.</div>';
    return;
  }

  sortRecipes();

  recipes.forEach((recipe, index) => {
    const item = document.createElement('li');
    item.className = 'recipe-card';

    item.innerHTML = `
      <div class="recipe-info">
        <h3 class="recipe-title">${recipe.name}</h3>
        <p class="recipe-description">${recipe.description}</p>
      </div>
      <div class="recipe-actions">
        <button class="favorite-button ${recipe.favorite ? 'active' : ''}" aria-label="Toggle favorite">
          ${recipe.favorite ? '★ Favorite' : '☆ Favorite'}
        </button>
        <button class="delete-button" aria-label="Delete recipe">Delete</button>
      </div>
    `;

    const favoriteButton = item.querySelector('.favorite-button');
    favoriteButton.addEventListener('click', () => {
      recipe.favorite = !recipe.favorite;
      renderRecipes();
    });

    const deleteButton = item.querySelector('.delete-button');
    deleteButton.addEventListener('click', () => {
      recipes.splice(index, 1);
      renderRecipes();
    });

    recipeList.appendChild(item);
  });
}

recipeForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!name || !description) {
    return;
  }

  recipes.unshift({ name, description, favorite: false });
  nameInput.value = '';
  descriptionInput.value = '';
  nameInput.focus();

  renderRecipes();
});

renderRecipes();
