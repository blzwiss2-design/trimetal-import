function openPopup(title, description, image){

  document.getElementById('popup').style.display = 'flex';

  document.getElementById('popup-title').innerText = title;

  document.getElementById('popup-description').innerText = description;

  document.getElementById('popup-img').src = image;

}

function closePopup(){

  document.getElementById('popup').style.display = 'none';

}