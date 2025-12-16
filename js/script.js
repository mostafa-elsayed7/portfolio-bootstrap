let toggleBtn = document.getElementById('toggleBtn');
toggleBtn.addEventListener('click' , function (){
    document.body.classList.toggle('dark-mode')
    toggleBtn.innerHTML = document.body.classList.contains('dark-mode')?
    `<i class="fa-solid fa-sun fs-3 text-warning mx-3">`:
        `<i class="fa-solid fa-moon fs-3 text-warning mx-3">`
})

// validation
let form = document.getElementById('formcontact');
let alertMessage = document.getElementById('alertMessage');

form.addEventListener('submit' , function (e){
    e.preventDefault();
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;
    if (name === '' || email === '' || message === ''){
        alertMessage.innerHTML=`<div class = "alert alert-danger alert-dismissible fade show" role="alert">
        all filds requird
        <button tybe="button" class="btn-close" data-bs-dismiss="alert" aria-label="close"></button>
        </div>`
        return
    }
    if(email.indexOf('@') === -1 || email.indexOf('.') === -1){
        alertMessage.innerHTML=`<div class = "alert alert-danger alert-dismissible fade show" role="alert">
        email requird @ and .
        <button tybe="button" class="btn-close" data-bs-dismiss="alert" aria-label="close"></button>
        </div>`  
        return;
    }
        alertMessage.innerHTML=`<div class = "alert alert-success alert-dismissible fade show" role="alert">
        the message sended succesfully we will send a message to you!!!
        <button tybe="button" class="btn-close" data-bs-dismiss="alert" aria-label="close"></button>
        </div>`  
})