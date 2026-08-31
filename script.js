 let weather = document.getElementById("weather");
    let button = document.getElementById("button");
    let output = document.querySelector(".output");

    button.addEventListener("click", () => {
      if (weather.value === "sunny") {
        output.textContent = "take ur sunglasses"
    
      } else if (weather.value === "rainy") {
         output.textContent = "take ur umbrella"

      } else {
        alert("invalid!");
      }
    });