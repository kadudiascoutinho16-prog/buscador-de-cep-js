//FUNÇÃO PRINCIPAL DO SISTEMA 
function bucarCep(event){
    event.preventDefault(); // função que impede o carregamento da pagina

    let cep = document.getElementById("input-cep").value//  
    document.getElementById("resultado").innerText = "carregando"
    fetch("https://viacep.com.br/ws/"+ cep +"/json/")// ela busca um recurso , más nesse caso seria a URL

    .then( resposta => resposta.json())

    .then (dados => { //dados contem todas as informaçoes do endereço
        
        if( dados.erro){
             document.getElementById("resultado").innerHTML = `<strong>
    cep não encontrado </strong>`
        } 
        document.getElementById("resultado").innerHTML = `Rua ${dados.logradouro} 
        <h3> endereço Encontrado: </h3>
      <p><strong>Rua</strong> ${dados.logradouro} </p>
      <p><strong>Bairro</strong>${dados.bairro}</p>
      <p><strong>Cidade</strong>${dados.localidade}</p>`
        
    }) 
     //caso perca a conexão ou falha na API//
      

}