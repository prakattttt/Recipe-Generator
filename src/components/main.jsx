import { useState } from "react";

export default function Main() {
  const [ingredients, setIngredients] = useState([
    "milk",
    "sugar",
    ,
    "honey",
    "caramel",
  ]);
  const ingredientListItems = ingredients.map((ing) => (
    <li className="item">{ing}</li>
  ));
  function handleSubmit(formData) {
    const ingredient = formData.get("ingredients");
    setIngredients((prevIngredients) => [...prevIngredients, ingredient]);
  }
  const [isShown, setIsShown] = useState(false);
  function showRecipie() {
    setIsShown((prevIsShown) => !prevIsShown);
  }
  return (
    <>
      <div className="form-section">
        <form action={handleSubmit} id="form">
          <input
            type="text"
            name="ingredients"
            id="ingredients"
            placeholder="e.g. condensed milk (at least four)"
          />
          <button className="btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              class="size-4"
            >
              <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
            </svg>
            Add ingridient:
          </button>
        </form>
      </div>
      {ingredients.length > 0 && (
        <section className="list-of-ingredients">
          <h1 className="main-heading">Ingredients on Hand: </h1>
          <ul className="list-items">{ingredientListItems}</ul>
        </section>
      )}
      {ingredients.length > 3 && (
        <section className="get-recipie-card">
          <div className="get-recipie-text">
            <h2>Ready for a Recipie?</h2>
            <p>Generate a recipie from your list of ingredients.</p>
          </div>
          <button className="btn-2" onClick={showRecipie}>
            {isShown ? "Hide" : "Get"} recipie
          </button>
        </section>
      )}
      {isShown && (
        <section className="recommendation-section">
          <h2 className="recommendation-title">Chef Claude Recommends:</h2>
          <article className="suggested-recipe-container" aria-live="polite">
            <p>
              Based on the ingredients you have available, I would recommend
              making a simple and delicious{" "}
              <strong>Beef Bolognese Pasta. </strong>
              Here is the recipe:
            </p>
            <h3>Beef Bolognese Pasta</h3>
            <div className="ingredients">
              <strong>Ingredients:</strong>
              <ul>
                <li>1 lb. ground beef</li>
                <li>1 onion, diced</li>
                <li>3 cloves garlic, minced</li>
                <li>2 tablespoons tomato paste</li>
                <li>1 (28 oz) can crushed tomatoes</li>
                <li>1 cup beef broth</li>
                <li>1 teaspoon dried oregano</li>
                <li>1 teaspoon dried basil</li>
                <li>Salt and pepper to taste</li>
                <li>8 oz pasta of your choice</li>
              </ul>
            </div>
            <div className="instructions">
              <strong>Instructions:</strong>
              <ol>
                <li>
                  Bring a large pot of salted water to a boil for the pasta.
                </li>
                <li>Cook the beef until browned, 5–7 minutes.</li>
                <li>Add onion and garlic; cook until translucent.</li>
                <li>Stir in tomato paste and cook 1 minute.</li>
                <li>Add tomatoes, broth, oregano, basil, salt, and pepper.</li>
                <li>Simmer 15–20 minutes.</li>
                <li>Cook and drain the pasta.</li>
                <li>Toss pasta with the sauce.</li>
                <li>Serve with basil or Parmesan.</li>
              </ol>
            </div>
          </article>
        </section>
      )}
    </>
  );
}
