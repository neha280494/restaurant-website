

export default function loadHome()
{
  
    const content = document.getElementById("content");
    const home_page = document. createElement("div");
    home_page.className= "Home_page";
   // home_page.innerHTML =`<h1>This is Home Page</h1>`;
   //Restaurant Name and Tagline
    const restaurantNameDiv = document.createElement("div")
    restaurantNameDiv.className="retaurant_name";
    const restaurantNameH1 = document.createElement("h1");
    restaurantNameH1.textContent="The Sherlock Homes";
    const restaurantNameP = document.createElement('p');
    restaurantNameP.textContent = "Where Every Meal Is a Mystery Worth Solving";
    restaurantNameP.className="hero";
    restaurantNameDiv.appendChild(restaurantNameH1);
    restaurantNameDiv.appendChild(restaurantNameP);
    home_page.appendChild(restaurantNameDiv);
    
//About Section
const aboutSectionDiv = document.createElement("div");
aboutSectionDiv.className="about_section";
const aboutSectionHeader = document.createElement("h2");
aboutSectionHeader.textContent ="Welcome to The Sherlock Holmes";
const aboutSectionP = document.createElement('p');
aboutSectionP.textContent="Step inside a world of intrigue, intellect, and irresistible flavors. Inspired by the legendary detective Sherlock Holmes, our restaurant blends Victorian charm with modern culinary craft. Every corner invites curiosity, every dish tells a story, and every visit feels like stepping into a case file waiting to unfold. Whether you're a devoted Holmesian or simply a lover of good food and great atmosphere, you/'ve just found your new favorite hideout";
aboutSectionDiv.appendChild(aboutSectionHeader);
aboutSectionDiv.appendChild(aboutSectionP);
home_page.appendChild(aboutSectionDiv);

//Culinary Philosophy
const culPhilDiv = document.createElement("div");
culPhilDiv.className="cul_phil";
const culPhilH1 = document.createElement("h1");
culPhilH1.textContent ="Our Culinary Philosophy";
const culPhilP1 = document.createElement("p");
culPhilP1.textContent = "At The Sherlock Holme, we believe dining should be an experience—not just a meal. Our chefs craft dishes that balance classic British comfort with contemporary flair, each plate designed with the precision of a detective examining clues.";
culPhilDiv.appendChild(culPhilH1);
culPhilDiv.appendChild(culPhilP1)
home_page.appendChild(culPhilDiv);
content.appendChild(home_page);


}