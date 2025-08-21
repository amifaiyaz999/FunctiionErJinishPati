function greetings(name,message) {
    let msg = `Hello ${name},${message}`;
    document.getElementById(`msg1`).innerHTML=msg
};

let x =6;
function add1(a,b){
    let y = 4
    document.getElementById("ms2").innerHTML= a+b+x+y
}
let add3 = (a,b)=>{
    document.getElementById("msg2").innerText = a + b + x
}