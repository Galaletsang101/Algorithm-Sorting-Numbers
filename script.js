let array = [1, 6, 4, 3, 10, 9];

function sort(array ){
for(let i=0; i<array.length; i++){
    for (let j=0; j<array.length + 1; j++){
        if(array[j]>array[j+1]){
            let temp =array[j];
            array[j]=array[j+1];
            array[j+1]=temp
        }
    }
}
document.getElementById('Numbers').innerHTML=array
}


sort(array);