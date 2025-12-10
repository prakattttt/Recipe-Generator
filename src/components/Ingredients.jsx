export default function Ingredients(props) {
    const ingredientListItems = props.ingredients.map((ing) => (
    <li className="item">{ing}</li>
  ));
  return (
    <>
      {props.ingredients.length > 0 && (
        <section className="list-of-ingredients">
        <h1 className="main-heading">Ingredients on Hand: </h1>
        <ul className="list-items">{ingredientListItems}</ul>
        <button className="ingrident-btn" onClick={props.clearAll}>Clear List</button>
      </section>
      )}
      {props.ingredients.length > 3 && (
        <section className="get-recipie-card">
          <div className="get-recipie-text">
            <h2>Ready for a Recipie?</h2>
            <p>Generate a recipie from your list of ingredients.</p>
          </div>
          <button className="btn-2" onClick={props.getRecipie}>
            Get recipie
          </button>
        </section>
      )}
    </>
  );
}
