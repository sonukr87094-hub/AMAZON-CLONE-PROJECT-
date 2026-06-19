// Search Function

function searchProduct(){

    let input =
    document.getElementById("searchInput")
    .value.toLowerCase();

    let products =
    document.querySelectorAll(".product");

    products.forEach(product=>{

        let text =
        product.innerText.toLowerCase();

        if(text.includes(input)){
            product.style.display="block";
        }
        else{
            product.style.display="none";
        }

    });
}


// Banner Slider

let banners = [
    "Images/banner.jpg",
    "Images/ac.jpg",
    "Images/fridge.jpg",
    "Images/microwave.jpg",
    "Images/washing.jpg"
];

let index = 0;

setInterval(()=>{

    index++;

    if(index>=banners.length){
        index=0;
    }

    document.getElementById("banner").src =
    banners[index];

},3000);


// Back To Top

document.getElementById("topBtn")
.addEventListener("click",()=>{

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

