const data = {
  mercury: "Distance: 57.9 million km | Speed: 47.8 km/s",
  venus: "Distance: 108.2 million km | Speed: 35 km/s",
  earth: "Distance: 149.6 million km | Speed: 29.8 km/s",
  mars: "Distance: 227.9 million km | Speed: 24.1 km/s",
  jupiter: "Distance: 778.5 million km | Speed: 13.1 km/s",
  saturn: "Distance: 1.43 billion km | Speed: 9.7 km/s",
  uranus: "Distance: 2.87 billion km | Speed: 6.8 km/s",
  neptune: "Distance: 4.5 billion km | Speed: 5.4 km/s"
};

document.querySelectorAll("input[name='planet']").forEach(input => {
  input.addEventListener("change", () => {
    document.getElementById("planetName").innerText =
      input.id.charAt(0).toUpperCase() + input.id.slice(1);
    document.getElementById("planetData").innerText = data[input.id];
  });
});
