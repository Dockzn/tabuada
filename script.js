let num = document.getElementById('txtn')
let tab = document.getElementById('seltab')

function tabuada(){
    txtn.innerHTML = ''

    if(num.value.length == 0){
        window.alert("Por favor, digite um número!")
    }else{
       let n = Number(num.value)
       tab.innerHTML = ''
       for (cont = 1; cont <= 10; cont++){
        let item = document.createElement('option')
        item.text = `${n} x ${cont} = ${n*cont}`
        document.getElementById('seltab').classList.remove('hidden');
        tab.appendChild(item)
       }
    }
}