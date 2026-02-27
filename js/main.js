let boxes = document.querySelectorAll(".row > div");
for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("click", function (e) {
    let j = i;
    let overlay = document.createElement("div");
    let div = document.createElement("div");
    let x = document.createElement("span");
    let rightAngle = document.createElement("span");
    let leftAngle = document.createElement("span");
    let img = document.createElement("img");
    let currentImageNumber = document.createElement("span");
    // img.classList.add('w-50','w-md-100')
    overlay.appendChild(div);
    x.classList.add("close");
    rightAngle.classList.add("right-angle");
    leftAngle.classList.add("left-angle");
    x.textContent = "X";
    currentImageNumber.classList.add("current-image");
    div.appendChild(img);
    div.appendChild(x);
    div.appendChild(rightAngle);
    div.appendChild(leftAngle);
    div.appendChild(currentImageNumber);
    rightAngle.innerHTML = '<i class="fa-solid fa-angle-right"></i>';
    leftAngle.innerHTML = '<i class="fa-solid fa-angle-left"></i>';
    document.body.appendChild(overlay);
    overlay.classList.add("overlay");
    changeCurrentImageNumber();
    showImage();
    overlay.addEventListener("click", function () {
      closeOverlay();
    });
    x.addEventListener("click", function (e) {
      e.stopPropagation();
      closeOverlay();
    });
    div.addEventListener("click", function (e) {
      e.stopPropagation();
    });
    document.addEventListener("keydown", handleKeydown);
    rightAngle.addEventListener("click", function (e) {
      e.stopPropagation();
      next();
      changeCurrentImageNumber();
    });
    leftAngle.addEventListener("click", function (e) {
      e.stopPropagation();
      prev();
      changeCurrentImageNumber();
    });
    function showImage() {
      img.src = boxes[j].children[0].src;
    }
    function handleKeydown(e) {
      if (e.key === "ArrowRight") {
        next();
        changeCurrentImageNumber();
      } else if (e.key === "ArrowLeft") {
        prev();
        changeCurrentImageNumber();
      } else if (e.key === "Escape") {
        closeOverlay();
      }
    }
    function next() {
      if (j < boxes.length - 1) {
        j++;
        showImage();
      } else {
        j = 0;
        showImage();
      }
    }
    function prev() {
      if (j > 0) {
        j--;
        showImage();
      } else {
        j = boxes.length - 1;
        showImage();
      }
    }
    function closeOverlay() {
      overlay.remove();
      document.removeEventListener("keydown", handleKeydown);
    }
    function changeCurrentImageNumber() {
      currentImageNumber.textContent = `${j+1}/${boxes.length}`;
    }
  });
}
