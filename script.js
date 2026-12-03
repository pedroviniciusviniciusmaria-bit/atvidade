function aocarregar(){
    let p = document.getElementById("mensagem8");
    p.innerHTML="Página carregada!";
    p.style.color="blue"
}

function movermouse(){
    let h2=document.getElementsByTagName("h2");
    h2[0].style.color="#F15A24";
}
function sairmouse(){
let h2=document.getElementsByTagName("h2");
    h2[0].style.color="#000000";
}
function alaranjarnome(){
    document.getElementById("nome").style.backgroundColor = "#FFF9C4"; 
    }
function alaranjaridade(){
    document.getElementById("idade").style.backgroundColor = "#FFF9C4"; 
    }
function alaranjaremail(){
    document.getElementById("email").style.backgroundColor = "#FFF9C4"; 
    }
function alaranjartelefone(){
    document.getElementById("telefone").style.backgroundColor = "#FFF9C4"; 
    }
function alaranjarcurso(){
    document.getElementById("curso").style.backgroundColor = "#FFF9C4"; 
    }
function alaranjardata(){
    document.getElementById("data").style.backgroundColor = "#FFF9C4"; 
    }
function alaranjarturno(){
    document.getElementById("turno").style.backgroundColor = "#FFF9C4"; 
    }
function desalaranjarnome(){
    document.getElementById("nome").style.backgroundColor = ""; 
    }
function desalaranjaridade(){
    document.getElementById("idade").style.backgroundColor = ""; 
    }
function desalaranjaremail(){
    document.getElementById("email").style.backgroundColor = ""; 
    }
function desalaranjartelefone(){
    document.getElementById("telefone").style.backgroundColor = ""; 
    }
function desalaranjarcurso(){
    document.getElementById("curso").style.backgroundColor = ""; 
    }
function desalaranjardata(){
    document.getElementById("data").style.backgroundColor = ""; 
    }
function desalaranjarturno(){
    document.getElementById("turno").style.backgroundColor = ""; 
    }
function cursotexto(){
    let p = document.getElementById("mensagem5");
    p.innerHTML="Curso selecionado: "+document.getElementById("curso").value;
    p.style.color="#025cb1";
}
function cadastro(){
    let nome= document.getElementById("nome").value;
    let idade= document.getElementById("idade").value;
    let email= document.getElementById("email").value;
    let telefone= document.getElementById("telefone").value;
    let curso= document.getElementById("curso").value;
    let data= document.getElementById("data").value;
    let turno= document.getElementById("turno").value;
    //esse laço serve para limpar as mensagens de erro que aparecem 
    // roda antes de todos os mensagen para apagar em cachoeira caso haja erro
    //obs: professor se meu codigo tem comentario é para eu mesmo lembrar dos comands, não é IA :D
    for(let i=1;i<=8;i++){
        document.getElementById("mensagem" +i).innerHTML="";
    } 

    let valido=true;

    if(nome==""){
        let p=document.getElementById("mensagem1");
        p.innerHTML="Digite seu nome!";
        p.style.color="red";
        valido=false;
    }
    if(idade==""){
        let p=document.getElementById("mensagem2");
        p.innerHTML="Digite sua idade!";
        p.style.color="red";
        valido=false;
    }
    if(idade<=0){
        let p=document.getElementById("mensagem2");
        p.innerHTML="Digite uma idade valida!";
        p.style.color="red";
        valido=false;
    }
    if(email==""){
        let p=document.getElementById("mensagem3");
        p.innerHTML="Digite seu email!";
        p.style.color="red";
        valido=false;
    }
    if(telefone==""){
        let p=document.getElementById("mensagem4");
        p.innerHTML="Digite seu telefone!";
        p.style.color="red";
        valido=false;
    }
    if(curso==""){
        let p=document.getElementById("mensagem5");
        p.innerHTML="Selecione um curso!";
        p.style.color="red";
        valido=false;
    }
    if(data==""){
        let p=document.getElementById("mensagem6");
        p.innerHTML="Informe sua data de nascimento!";
        p.style.color="red";
        valido=false;
    }
    if(turno==""){
        let p=document.getElementById("mensagem7");
        p.innerHTML="Selecione um turno!";
        p.style.color="red";
        valido=false;
    }
    // valido serve para classificar apenas se tudo for valor=true
    //se algum for false executa a mensagem de erro
    if(valido){
        let classe;
        if(idade<=11){
            classe="Criança";
            }
        else if(idade<=17){
            classe="Adolescente";
            }
        else if(idade<=59){
            classe="Adulto";
            }
        else{
            classe="Idoso";
        }
        let p=document.getElementById("mensagem8");
        p.innerHTML="Cadastro realizado com sucesso! Classificação: "+classe;
        p.style.color="green";
        function mudarcor(){
        document.body.style.backgroundColor = "#97fc97";
}
        
    }
}

function limpar(){
    let nome= document.getElementById("nome").value="";
    let idade= document.getElementById("idade").value="";
    let email= document.getElementById("email").value="";
    let telefone= document.getElementById("telefone").value="";
    let curso= document.getElementById("curso").value="";
    let data= document.getElementById("data").value="";
    let turno= document.getElementById("turno").value="";
    document.body.style.backgroundColor = "";
    document.getElementById("mensagem8").innerHTML = "";
}
