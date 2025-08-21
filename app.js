let arrayNames = [];

let limiteDePessoas = 100;

function addFriend(){
    let typeName = document.getElementById('amigo').value;
    if(typeName.trim() !== ""){
        arrayNames.push(typeName);
        console.log(arrayNames);
        typeName = document.getElementById('amigo').value = "";
        friendList();
    }else{
        alert('Digite um nome válido para adicionar.')
    }
}

function friendList(){
    document.getElementById('listaAmigos').innerHTML = "";
    for(let i = 0; i < arrayNames.length; i++){
        let addListFriend = document.createElement('li');
        addListFriend.textContent = arrayNames[i];
        document.getElementById('listaAmigos').appendChild(addListFriend);
    } 
}

function friendDraw(tag, texto){
    document.getElementById('listaAmigos').innerHTML = "";
    document.getElementById('resultado').innerHTML = "";
    let radomFriend = Math.floor(Math.random() * arrayNames.length);

    
    let mostraSorteio = document.createElement('li');
    let youFriendIs = arrayNames[radomFriend];

    console.log(youFriendIs)
    mostraSorteio.textContent = 'O seu amigo secreto é: ' + youFriendIs;
    document.getElementById('resultado').appendChild(mostraSorteio);
}
