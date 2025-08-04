
const pic = document.getElementById("profile");

pic.addEventListener("click", () => {
  const currentWidth = pic.offsetWidth;
  const newSize = currentWidth * 1.1;

  pic.style.width = newSize + "px";
  pic.style.height = newSize + "px";
  pic.style.borderRadius = newSize / 2 + "px";
});

const listItems = document.querySelectorAll("#aboutlist li");

listItems.forEach((item) => {
  item.addEventListener("mouseover", () => {
    item.style.fontWeight = "bold";
    item.style.color = "#055fbfff"; 
  });

  item.addEventListener("mouseout", () => {
    item.style.fontWeight = "normal";
    item.style.color = "#666";
  });
});
