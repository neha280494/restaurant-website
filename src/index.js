import loadContact from "./contact";
import loadHome from "./home";
import loadMenu from "./menu";
import "./styles.css";

loadHome();

const content = document.getElementById("content");

function clearContent() {
    content.innerHTML="";
}

document.getElementById("contactBtn").addEventListener(
    "click", () => {
        clearContent();
        loadContact();
    }
)

document.getElementById("homeBtn").addEventListener(
    "click", () => {
        clearContent();
        loadHome();
    }
)

    document.getElementById("menuBtn").addEventListener(
    "click", () => {
        clearContent();
        loadMenu();
    }
)

