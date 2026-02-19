export default function loadContact(){

    const content = document.getElementById("content");
    const contact_page = document.createElement("div");
    contact_page.className = "contact_page";
     const card = document.createElement("section");
     card.className ="card";
     card.innerHTML=`    <div class="card_body">
        <h1>Book Us!</h1>
        <p>Cases fill up quickly. Secure your table and begin your culinary investigation today.</p>

    </div>
    <div>
        <p>Located just off the cobblestone charm of downtown, the Baker Street Bistro is your portal to Victorian London—no time machine required.</p>
        <p> 221B Baker Street, London, NW1 6XE</p>
    </div>
    <div>
        <h1>Phone :</h1>
        <p>tel: 020 7123 4567 , +44 20 7123 4567 </p>
    </div>
    <div>
        <h1>Email:</h1>
        <p>thebakerstreetbistro@gmail.com</p>
    </div>`

    contact_page.appendChild(card);
    content.appendChild(contact_page);

}
