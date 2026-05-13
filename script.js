let images =
  document.querySelectorAll(".gallery img");

let currentIndex = 0;

/* Open Lightbox */

function openImage(src){

  document.getElementById("lightbox").style.display =
    "flex";

  document.getElementById("lightbox-img").src =
    src;

  for(let i=0; i<images.length; i++){

    if(images[i].src === src){

      currentIndex = i;
    }
  }
}

/* Close Lightbox */

function closeImage(){

  document.getElementById("lightbox").style.display =
    "none";
}

/* Next Image */

function nextImage(){

  currentIndex++;

  if(currentIndex >= images.length){

    currentIndex = 0;
  }

  document.getElementById("lightbox-img").src =
    images[currentIndex].src;
}

/* Previous Image */

function prevImage(){

  currentIndex--;

  if(currentIndex < 0){

    currentIndex = images.length - 1;
  }

  document.getElementById("lightbox-img").src =
    images[currentIndex].src;
}

/* Filter Images */

function filterImages(category){

  let allImages =
    document.querySelectorAll(".gallery img");

  allImages.forEach(function(image){

    if(
      category === "all" ||
      image.classList.contains(category)
    ){

      image.style.display = "block";
    }

    else{

      image.style.display = "none";
    }
  });
}