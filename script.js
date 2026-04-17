const input = document.querySelector(".adiciona")
const botao = document.getElementById("botao")
const formulario = document.querySelector("form")
const alerta = document.querySelector(".alerta")
const footer = document.querySelector("footer")

//adicionei um evento no botão, com uma função que faz mostrar o valor 
// do input ao clicar, e se for vazio, faz a função parar naquele ponto
botao.addEventListener("click", () => {
     console.log(input.value)
    const valorDoInput = input.value.trim()

    if (valorDoInput === "") {
    return
}

    const novoItem = document.createElement("label")

    novoItem.innerHTML = `
        <div>
            <img class="circulo1" src="imagens/circulo1.svg" alt="">
            <img class="circulo2" src="imagens/circulo2.svg" alt="">
            <img class="confere" src="imagens/confere.svg" alt="">
            <input type="checkbox">${valorDoInput}
        </div>
        <img class="lixo" src="imagens/Frame.svg" alt="">
    `

    formulario.appendChild(novoItem)
    input.value = ""
})

formulario.addEventListener("click", (evento) => {
    if (evento.target.classList.contains("lixo")) {
        const itemDaLista = evento.target.closest("label")

        itemDaLista.style.display = "none"
        alerta.classList.add("show-result")
        console.log("clicou no lixo")
    }
})



