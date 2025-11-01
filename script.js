let numero = document.getElementById("calc")
let mudar = document.getElementById("mudar")
let retirar = document.getElementById("retirar")
let delet = document.getElementById("del")
mudar.addEventListener('click',()=>{numero.classList.add("menor")})
retirar.addEventListener('click',()=>{numero.classList.remove("menor")})
delet.addEventListener('click',()=>{numero.classList.remove("menor")})

function insert(num){
    var numero = document.getElementById("calc").innerHTML
    document.getElementById("calc").innerHTML = numero + num
    if(numero.length > 16){
        document.getElementById("calc").innerHTML = numero.substring(0, numero.length -2)
    }
}

function clea(){
    document.getElementById("resultado").innerHTML = ""
    document.getElementById("calc").innerHTML = ""
}

function remove(){
    var numero = document.getElementById("calc").innerHTML
    document.getElementById("calc").innerHTML = numero.substring(0, numero.length -1)
    var res = document.getElementById("resultado").innerHTML
    document.getElementById("resultado").innerHTML = ""
}

function calcular(){
    var res = document.getElementById("resultado").innerHTML
    var numero = document.getElementById("calc").innerHTML
    document.getElementById("resultado").innerHTML = eval(numero)
}

