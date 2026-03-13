function openTab(tab){

document.querySelectorAll(".tab").forEach(t => t.style.display="none")

document.getElementById(tab).style.display="block"

}

openTab("generator")



function generateQR(){

let ssid=document.getElementById("ssid").value
let pass=document.getElementById("pass").value

let wifi=`WIFI:S:${ssid};T:WPA;P:${pass};;`

QRCode.toCanvas(wifi,function(err,canvas){

let q=document.getElementById("qrcode")

q.innerHTML=""

q.appendChild(canvas)

})

}



function generatePassword(){

let chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#"

let pass=""

for(let i=0;i<12;i++){

pass+=chars[Math.floor(Math.random()*chars.length)]

}

document.getElementById("generatedPassword").innerText=pass

}



let slider=document.getElementById("slider")

slider.oninput=function(){

document.getElementById("strength").innerText=this.value

document.getElementById("bar").style.width=this.value+"%"

}



function parseWifiQR(text){

let s=text.match(/S:(.*?);/)
let p=text.match(/P:(.*?);/)

document.getElementById("scanSSID").innerText=s?s[1]:""
document.getElementById("scanPASS").innerText=p?p[1]:""

}



let scanner=new Html5QrcodeScanner("reader",{fps:10,qrbox:250})

scanner.render((decodedText)=>{

parseWifiQR(decodedText)

})



function saveNetwork(){

let ssid=document.getElementById("ssid").value
let pass=document.getElementById("pass").value

let networks=JSON.parse(localStorage.getItem("wifi")||"[]")

networks.push({ssid,pass})

localStorage.setItem("wifi",JSON.stringify(networks))

displayNetworks()

}



function displayNetworks(){

let list=document.getElementById("networkList")

list.innerHTML=""

let networks=JSON.parse(localStorage.getItem("wifi")||"[]")

networks.forEach(n=>{

let li=document.createElement("li")

li.innerText=n.ssid+" : "+n.pass

list.appendChild(li)

})

}

displayNetworks()