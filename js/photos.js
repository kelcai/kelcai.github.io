// About page photos: click one to open it full screen with its caption.
{
  const viewer = document.querySelector(".viewer");
  const picture = viewer.querySelector("img");
  const caption = viewer.querySelector("p");

  document.querySelectorAll(".photos button").forEach((button) => {
    button.addEventListener("click", () => {
      const thumb = button.querySelector("img");
      picture.src = thumb.src;
      picture.alt = thumb.alt;
      caption.textContent = button.dataset.caption;
      viewer.showModal();
    });
  });

  // Click anywhere to close. Esc also works.
  viewer.addEventListener("click", () => viewer.close());
}
