export default function loadMenu()
{

    const content = document.getElementById("content");
    const menu_page = document. createElement("div");
    menu_page.className= "menu_page";
    menu_page.innerHTML =`<h1>🍽️ Signature Dishes </h1>

<h3>The Hound of the Baskervilles Steak</h3>
<p>A smoky, char-grilled prime cut served with ember-roasted potatoes and a dark peppercorn glaze. Bold, intense, unforgettable.</p>

<h3>221B Baker Street Pie</h3>
<p>A hearty Victorian-style savory pie with slow-cooked beef, root vegetables, and a flaky golden crust. Comfort food worthy of Mrs. Hudson.</p>

<h3>Moriarty’s Trap</h3>
<p>A dangerously delicious dessert—dark chocolate mousse layered with raspberry “evidence” and a hidden crunch that reveals itself only at the end.</p>

<h3>The Reichenbach Falls Cocktail</h3>
<p>A dramatic blend of gin, citrus, and a cascading mist of dry ice. A drink with a flair for the theatrical.</p>

<h3>The Case File Sampler</h3>
<p>A selection of small bites, each inspired by a different Sherlock story. Perfect for detectives who want to examine all the clues.</p>

`;

    content.appendChild(menu_page);
}