let a = localStorage.getItem("clickCount")
let b = localStorage.getItem("amount")
let c = localStorage.getItem("multiply")
let clickCount
let clickCounter = document.getElementById("counter")
let cookie = document.getElementById("cookieBut")
let multiply
let buy = document.querySelectorAll("[data-price]")
let price = Array.from(document.querySelectorAll(".price"))
let amountCounter = Array.from(document.querySelectorAll(".amountCounter"))
let amount
let buttons = Array.from(document.querySelectorAll(".buyBut"))
let multiplyCounter = document.getElementById("multiply")
let bonus = 0
let bonusCounter = document.getElementById("bonus")
let time
let bonusTime
let bonusActive = false

try{
    clickCount=Math.round(Number(a))
    amount=JSON.parse(b)
    multiply=Number(c)
    multiplyCounter.innerHTML=multiply
    clickCounter.innerText=Math.round(clickCount)
    for(let i = 0; i<amount.length; i++){
        amountCounter[i].innerHTML=amount[i]
    }
}
catch{
    clickCount=0
    amount = [0, 0]
    multiply = 1
    localStorage.setItem("clickCount", clickCount)
    localStorage.setItem("amount", JSON.stringify(amount))
    localStorage.setItem("multiply", multiply)
}

price.forEach((element)=>
element.innerHTML=element.dataset.price + " clicks")
clickCounter.innerHTML=clickCount
bonusCounter.innerHTML=bonus.toFixed(1)

function funClick(){
    clickCount+=1*multiply
    localStorage.setItem("clickCount", clickCount)
    clickCounter.innerHTML=Math.round(clickCount)
    if(!bonusActive){
        bonus+=0.3
        bonusCounter.innerHTML=bonus.toFixed(1)
    }
    if(!time && !bonusActive){
        time = setInterval(()=>{
            bonus-=0.1
            bonusCounter.innerHTML=bonus.toFixed(1)

            if(bonus<0){
                clearInterval(time)
                time = null
                bonus=0
                bonusCounter.innerHTML=bonus.toFixed(1)
            }
        }, 1000)
    }
    if(bonus>=5){
        bonusActive=true
        multiply*=5
        clearInterval(time)
        time=null
        multiplyCounter.innerHTML=multiply
        bonus=0
        bonusCounter.innerHTML="Bonus active!"
        bonusTime = setTimeout(()=>{
            multiply/=5
            multiplyCounter.innerHTML=multiply
            bonusTime=null
            clearTimeout(bonusTime)
            bonusActive=false
        }, 10000)
    }
}
function funBuy(event){
    if(clickCount>=parseFloat(event.currentTarget.dataset.price)){
        multiply+=parseFloat(event.currentTarget.dataset.multiply)
        multiplyCounter.innerText=multiply
        clickCount-=parseFloat(event.currentTarget.dataset.price)
        amount[Number(event.currentTarget.dataset.num)]+=1
        amountCounter[[Number(event.currentTarget.dataset.num)]].innerHTML=amount[Number(event.currentTarget.dataset.num)]
        clickCounter.innerText=Math.round(clickCount)
        localStorage.setItem("clickCount", clickCount)
        localStorage.setItem("amount", JSON.stringify(amount))
        localStorage.setItem("multiply", multiply)
    }
    else{
        alert("Not enough clicks")
    }
}