let btn = document.getElementsByClassName('signup')[0];
let cover = document.getElementsByClassName('cover')[0];
let headline = document.querySelector('.text h1');
let pargraph = document.querySelector('.text span');
let span = document.querySelector('.text span span');
let container = document.getElementsByClassName('container')[0];
let text = document.getElementsByClassName('text')[0];
let submitbtn = document.querySelector('#loginForm .btn');
let confirmy = document.getElementsByClassName('confirm')[0];

let login = document.createElement('span');
login.textContent = 'LogIn';
login.className = 'login';

function goToSignUp() {
    cover.style.left = '50%';
    cover.style.borderRadius = '60px 10px 10px 60px';

    container.style.flexDirection = 'row-reverse';

    text.style.marginLeft = '50px';
    text.style.marginRight = '0px';

    headline.textContent = 'Welcome To Sign Up Page';

    pargraph.textContent = 'Have An Account? ';
    pargraph.appendChild(login);

    submitbtn.textContent = 'Sign Up';

    confirmy.style.display = 'block';
}

function goToLogin() {
    cover.style.left = '0%';
    cover.style.borderRadius = '10px 60px 60px 10px';

    container.style.flexDirection = 'row';

    text.style.marginRight = '50px';
    text.style.marginLeft = '0px';

    headline.textContent = 'Welcome To Login Page';

    pargraph.textContent = "Don't Have an account? ";
    pargraph.appendChild(btn); 

    submitbtn.textContent = 'Login';

    confirmy.style.display = 'none';
}

btn.onclick = goToSignUp;
login.onclick = goToLogin;
