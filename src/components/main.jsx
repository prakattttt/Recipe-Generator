import { useState } from "react";

export default function Main() {
  const [ingredients, setIngredients] = useState([]);
  const ingredientListItems = ingredients.map((ing) => (
    <li className="item">{ing}</li>
  ));
  function handleSubmit(formData) {
    const ingredient = formData.get("ingredients");
    setIngredients((prevIngredients) => [...prevIngredients, ingredient]);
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
            <button className="btn-2">Get a recipie</button>
          </section>
          )}
    </>
  );
}
