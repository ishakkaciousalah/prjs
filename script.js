function reversestring(str) {
    let a="";
    let count=0
    for (let i = str.length -1; i >= 0; i--) {
        a+=str[i];
        
    }
    return a;

}

console.log(reversestring("ishak"))
function calcule(str) {
    let count=0;
    for (let i = 0; i < str.length; i++) {
        count+=1;
        
    }
    return count;
}
console.log(calcule("ishak"));

function cap(ww) {
    return ww.split(" ").map(w => w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join(" ");


}

console.log(cap("hello si issam "));

function nn(arra) {
    return Math.min(...arra);
    

    
}

console.log(nn([1,2,3,4,5,6,7,8,9]));

function faaah(fa){
    return Math.max(...fa);

}console.log(faaah([1,2,3,4,5,6,7,8,9]));


function sum(mmm) {
    let s=0;
    for (let i = 0; i < mmm.length; i++) {
        const element = mmm[i];
        s += element;
    }
    return s;
}

console.log(sum([1,2,3,4,5,6,7,8,9]));

function filtree(ll) {
    return ll.filter(x => x % 2 === 0);
    
}

console.log(filtree([1,2,3,4,5,6,7,8,9]));

function vv(ppp){
    return ppp.filter(x=> x % 2 !== 0);


}


console.log(vv([1,2,3,4,5,6,7,8,9]));

function factorial(n) {
let result = 1;
for (let i = 1; i <= n; i++) {
result *= i;
}
return result;
}

console.log(factorial(5));

function pprime(nombre) {
     if (nombre /1 ===nombre && nombre /nombre === 1) {
        return true;
     }
     return false;
    
}
console.log(pprime(7));

function fibonacci(n) {
    let seq = [0, 1];

    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }

    return seq.slice(0, n);
}
console.log(fibonacci(10));
