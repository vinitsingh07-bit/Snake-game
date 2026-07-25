const stars = document.querySelectorAll('.star i');
const submitButton = document.getElementById('button');
let rating = 0;

stars.forEach((star, index) => {
  star.addEventListener('mouseover', () => {
    highlightStars(index);
  });

  star.addEventListener('mouseout', () => {
    highlightStars(rating - 1);
  });

  star.addEventListener('click', () => {
    rating = index + 1;
    highlightStars(index);
  });
});

submitButton.addEventListener('click', () => {
  if (rating === 0) {
    alert('Please choose a rating before submitting.');
    return;
  }
  alert(`Thanks for your ${rating}-star rating!`);
});

function highlightStars(index) {
  stars.forEach((star, starIndex) => {
    if (starIndex <= index) {
      star.classList.replace('fa-regular', 'fa-solid');
    } else {
      star.classList.replace('fa-solid', 'fa-regular');
    }
  });
}
