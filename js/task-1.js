const listItems = document.querySelectorAll(".item");
console.log(`Number of categories: ${listItems.length}`);

listItems.forEach((item) => {
  const heading = item.querySelector("h2").textContent;
  const amount = item.querySelector("ul").children.length;
  console.log(`Category: ${heading}`);
  console.log(`Elements: ${amount}`);
});
