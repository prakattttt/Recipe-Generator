export default function Recipie() {
    return(
<section className="recommendation-section">
    <h2 className="recommendation-title">Chef Claude Recommends:</h2>
    <article className="suggested-recipe-container" aria-live="polite">
      <p>
        Based on the ingredients you have available, I would recommend making a
        simple and delicious <strong>Beef Bolognese Pasta. </strong>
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
          <li>Bring a large pot of salted water to a boil for the pasta.</li>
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
    )
}
