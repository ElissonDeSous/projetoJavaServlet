async function chamarSerlet(){
    const mensagem = document.getElementById("resposta")
     const res = await fetch("http://localhost:8080/ola")

     const dados = await res.json();

     if(res.ok){
        console.log(dados)
         mensagem.innerHTML = dados.mensagem
     }
}

chamarSerlet()