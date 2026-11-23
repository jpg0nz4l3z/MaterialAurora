//Ejercicio 3.1
const elements = document.querySelectorAll(".info-item");

elements[0].querySelector("span").innerHTML = document.title;
elements[1].querySelector("span").innerHTML = window.location.pathname;
elements[2].querySelector("span").innerHTML = navigator.language;
elements[3].querySelector("span").innerHTML = window.innerWidth + " x " + window.innerHeight;
elements[4].querySelector("span").innerHTML = screen.width + " x " + screen.height;
elements[5].querySelector("span").innerHTML = navigator.userAgent;


//Ejercicio 3.2
const iframe = document.querySelector("iframe");
const url = document.querySelector(".notice")
url.innerHTML = iframe.src;

//--------------------------------------------
let conteoHistorial = []
const botones = document.querySelectorAll(".panel");
let conteoAdelante = 0;
function historial() {
    conteoHistorial.push(iframe.contentWindow.history);
    conteoAdelante++;
    //alert(conteoHistorial.length + " - " + conteoAdelante)


    if (conteoAdelante < conteoHistorial.length) {
        botones[1].querySelectorAll("button")[1].style.backgroundColor = "";
        botones[1].querySelectorAll("button")[1].disabled = false;
    } else {
        botones[1].querySelectorAll("button")[1].disabled = true;
        botones[1].querySelectorAll("button")[1].style.backgroundColor = "gray";
    }

    if (conteoHistorial.length >= 2 && conteoAdelante > 1) {
        botones[1].querySelectorAll("button")[0].style.backgroundColor = "";
        botones[1].querySelectorAll("button")[0].disabled = false;
    } else {
        botones[1].querySelectorAll("button")[0].disabled = true;
        botones[1].querySelectorAll("button")[0].style.backgroundColor = "gray";
    }

}

function adelante() {

    if (conteoAdelante < conteoHistorial.length) {
        conteoHistorial.pop();
        iframe.contentWindow.history.forward();
    }

}

function atras() {
    if (conteoHistorial.length >= 2 && conteoAdelante > 1) {
        conteoAdelante -= 2;
        conteoHistorial.pop();
        iframe.contentWindow.history.back();
    }

}



//Ejercicio 3.3
const pUsuario = document.querySelector("#nombre-usuario");
const botonesUsuario = document.querySelectorAll("#nombre-usuario ~ button");
botonesUsuario[0].onclick = () => crearCookie("username");
botonesUsuario[1].onclick = () => borrarCookie();
chequearCookie("username");


function crearCookie(cname)    {
    const username = prompt("Por favor introduzca su nombre:");
    if (username != "" && username != null) {
        document.cookie = `${cname}=${username}`
    }
    pUsuario.textContent = getCookie(cname);
}

function borrarCookie() {
    document.cookie = `username=`
    pUsuario.textContent = 'Anónimo'
}


function chequearCookie(cname) {
    const username = getCookie(cname);
    if(username != null && username.trim() != ""){
        pUsuario.textContent = getCookie(cname);
    }
}

function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}
