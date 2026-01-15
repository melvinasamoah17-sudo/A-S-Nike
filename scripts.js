// Initialize Animate On Scroll (AOS)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: false
    });

    // Only run slider logic if we are on the home page (index.html)
    const slider = document.getElementById("slider");
    if (slider) {
        initProductSlider();
    }
});

// Featured Products Slider Logic (for index.html)
const shoes = [
    { name: "Nike Air Max", price: "650.00 GHS", img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/c12fd321-c88d-4015-b565-30da5560d82a/NIKE+AIR+MAX+270+%28PS%29.png" },
    { name: "Nike React", price: "330.00 GHS", img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/95175882-844c-4b92-92f8-c0799f05dd8e/NIKE+REACT+HYPERSET.png" },
    { name: "Nike Air Force 1", price: "400.00 GHS", img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/743aa180-7faf-4386-9286-6cf49d4cd394/AIR+FORCE+1+%2707.png" },
    { name: "Nike Zoom Fly", price: "580.00 GHS", img: "https://cdn-images.farfetch-contents.com/19/69/70/42/19697042_43976036_1000.jpg" },
    { name: "Nike Pegasus", price: "260.00 GHS", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoRYOHAzXfrnvhQ1XdhonL2sIdfLM-pxr6wQ&s" },
    { name: "Nike Revolution", price: "320.00 GHS", img: "https://www.shopwss.com/cdn/shop/files/FB2207007_3.jpg?v=1731028453" },
    { name: "Nike Alpha", price: "570.00 GHS", img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/a192715c-9e11-48fa-a6a1-1220c4303d2e/NIKE++ALPHA+MENACE+DUNK.png" }
];

let position = 0;
const cardWidth = 220; // 200px width + 20px gap

function initProductSlider() {
    const slider = document.getElementById("slider");
    shoes.forEach(shoe => {
        const div = document.createElement("div");
        div.className = "product-card bg-white rounded-lg shadow-lg";
        div.setAttribute("data-aos", "zoom-in");
        div.innerHTML = `
            <img src="${shoe.img}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="font-semibold">${shoe.name}</h3>
                <p class="text-gray-600">${shoe.price}</p>
                <button class="mt-3 bg-black text-white px-4 py-2 rounded">Buy Now</button>
            </div>
        `;
        slider.appendChild(div);
    });
}

function slideRight() {
    const slider = document.getElementById("slider");
    const maxPosition = -(shoes.length - 5) * cardWidth;
    position -= (cardWidth * 2);
    if (position < maxPosition) position = maxPosition;
    slider.style.transform = `translateX(${position}px)`;
    AOS.refresh();
}

function slideLeft() {
    const slider = document.getElementById("slider");
    position += (cardWidth * 2);
    if (position > 0) position = 0;
    slider.style.transform = `translateX(${position}px)`;
    AOS.refresh();
}