const words = [
  'Frontend Developer',
  'Creative Designer',
  'JavaScript Coder',
  'UI/UX Creator'
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById('typing');

function typeEffect(){

  const current = words[wordIndex];

  if(!deleting){
    typing.textContent = current.substring(0,charIndex++);

    if(charIndex > current.length){
      deleting = true;
      setTimeout(typeEffect,1200);
      return;
    }
  }
  else{
    typing.textContent = current.substring(0,charIndex--);

    if(charIndex < 0){
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect,deleting ? 60 : 120);
}

 typeEffect();