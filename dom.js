let firstname="GOKULnath";
let secondname="TAnya";
let a=firstname.toLowerCase()
let b=a.split("");
let c=secondname.toLowerCase()
let d=c.split("");

for(i=0;i<b.length;i++){
    for(j=0;j<d.length;j++){
        if (b[i]==d[j]){
            b.splice(i,1)
            d.splice(j,1)
            i--
        }
    }
}

let e = [...b,...d]
console.log( e.length)


    
if ([].includes(e.length)) {
    console.log("FRIEND");
}
else if ([].includes(e.length)) {
    console.log("LOVE");
}
else if ([].includes(e.length)) {
    console.log("AFFECTION");
}
else if ([].includes(e.length)) {
    console.log("MARRIAGE");
}
else if ([].includes(e.length)) {
    console.log("ENEMY");
}
else if ([].includes(e.length)) {
    console.log("SISTER");
}







