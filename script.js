// ✅ BMI CALCULATOR
document.getElementById("bmi-form").addEventListener("submit", function(e) {
    e.preventDefault();

    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;
    let result = document.getElementById("bmi-result");

    if(height === "" || weight === ""){
        result.innerHTML = "Please enter valid height and weight.";
        return;
    }

    height = height / 100; // convert cm to meters
    let bmi = (weight / (height * height)).toFixed(1);

    let category = "";

    if(bmi < 18.5){
        category = "Underweight";
    } 
    else if(bmi >= 18.5 && bmi < 24.9){
        category = "Normal weight ✅";
    } 
    else if(bmi >= 25 && bmi < 29.9){
        category = "Overweight";
    } 
    else{
        category = "Obese";
    }

    result.innerHTML = `Your BMI is <strong>${bmi}</strong> (${category})`;
});


// ✅ CONTACT FORM (Fake submission for demo)
document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault();

    alert("✅ Thank you! Your message has been sent.");

    // Reset form after submission
    this.reset();
});


// ✅ NAVBAR COLOR CHANGE ON SCROLL
window.addEventListener("scroll", function(){
    const navbar = document.getElementById("navbar");

    if(window.scrollY > 50){
        navbar.style.backgroundColor = "#000";
        navbar.style.transition = "0.3s";
    }else{
        navbar.style.backgroundColor = "#111";
    }
});


// ✅ ACTIVE NAV LINK HIGHLIGHT
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");

        if(a.getAttribute("href").includes(current)){
            a.classList.add("active");
        }
    });
});
