function evenSizeString(str){
    const size = str.length;
    if(size%2===0){
        console.log('even size');
        return true;
    }
    else
    {
        console.log('odd size');
        return false;
    }
    console.log(str,size);
}
// evenSizeString('dhaka')
// evenSizeString('faka')


function doubleOrTriple(number,doDouble){
     if(doDouble===true){
        const result = number*2;
        return result;
     }
     else{
        const result = number*3;
        return result;
     }
}
console.log(doubleOrTriple(20,true));
console.log(doubleOrTriple(20,false));
console.log(doubleOrTriple(30,false));

