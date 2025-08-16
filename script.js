function carregar(){
var msg = window.document.getElementById("msg")
var img = window.document.getElementById("imagem")
var saudacao =window.document.getElementById("saudacao")
var data = new Date()
var hora = data.getHours()
//var hora = 14
msg.innerHTML =`<strong>Agora são ${hora} horas!</strong>`

if(hora >= 0 && hora < 12 ){
    img.src = "manha.jpg"
    window.document.body.style.background = '#FFF8DC'
    document.querySelector('h1').style.color = 'black'
    document.querySelector('footer').style.color = 'black'
    saudacao.innerHTML = '<strong>Bom dia flor do dia!</strong>'
}

else if (hora >= 12 && hora < 18 ){

    img.src = "tarde.jpg"
    window.document.body.style.background = '#FFE4C4'
    saudacao.innerHTML = '<strong>Boa tarde!</strong>'
}

else {

    img.src = "noite.jpg"
    window.document.body.style.background = '#4682B4'
    saudacao.innerHTML = "<strong>Boa noite</strong>"


}
}





//<></>