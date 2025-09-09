function reload() {
    window.location.reload();
}
const API_KEY = "26917582afc44590bd716faadf274c31";     
const url = "https://newsapi.org/v2/everything?q="      
window.addEventListener('load', () => {
    fetchNews("Indian");    
});

async function fetchNews(query) {
    const res = await fetch(`${url}${query}&sortBy=publishedAt&apiKey=${API_KEY}`);  

    const data = await res.json();  
    console.log(data);

    bindData(data.articles);   
}

function bindData(articles) {
    const cardsContainer = document.getElementById("cards-container");
    const templateNews = document.getElementById("template-card");

    
    cardsContainer.innerHTML = "";
    
    articles.forEach(article => {
        if (!article.urlToImage) {
            return; 
        }
        const cardClone = templateNews.content.cloneNode(true); 
        fillDataInCard(cardClone, article);

      
        cardsContainer.appendChild(cardClone);
    });
}

function fillDataInCard (cardClone, article) {
    const newsImg = cardClone.querySelector('#news-img');
    const newsTitle = cardClone.querySelector('#news-title');
    const newsSrc = cardClone.querySelector('#news-source');
    const newsDesc = cardClone.querySelector('#news-desc');

    newsImg.src = article.urlToImage;
    newsTitle.innerHTML = article.title;
    newsDesc.innerHTML = article.description;

    const date = new Date(article.publishedAt).toLocaleString("en-US", {
        timeZone: "Asia/Jakarta"
    });
    newsSrc.innerHTML = `${article.source.name} - ${date}`;

    cardClone.firstElementChild.addEventListener("click", () => {
        window.open(article.url, "_blank");
    })
}

let currSelectedItem = null;
function navItemClick(id) {
    fetchNews(id);
    const navItem = document.getElementById(id);
    currSelectedItem?.classList.remove('active');
    currSelectedItem = navItem;
    currSelectedItem.classList.add('active');
}

const searchButton = document.getElementById("search-button");
const searchText = document.getElementById("search-input");

searchButton.addEventListener('click', () => {
    const query = searchText.value;
    if (!query) {   
        return;
    }

    fetchNews(query);
    currSelectedItem?.classList.remove('active');
    currSelectedItem = null;
});
