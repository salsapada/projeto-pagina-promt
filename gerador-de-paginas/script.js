/* 
Lógica de Programação

Algoritmo - Receita de BOLO

[ ] Saber quando o botão foi clicado
[ ] Pegar o texto do TextArea
[ ] Enviar para a IA(servidor)
[ ] Pegar a resposta da IA
[ ] Colocar na tela
    [ ] Código
    [ ] Resultado do Código     
[ ] Refinar nosso resultado        

    querySelector - pega um elemento que eu escolher
    HTML - document
    JavaScript - script
*/

let endereco = "https://api.groq.com/openai/v1/chat/completions"
let chave = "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"

async function gerarCodigo() {

    let TextArea = document.querySelector(".texto-pagina").value

    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"
        },

        body: JSON.stringify({
            "model": "openai/gpt-oss-120b",

            "messages": [
                {
                    "role": "user",
                    "content": TextArea
                },
                {
                     "role": "system",
                    "content": "Você é um desenvolvedor web especialista em criação de landing pages modernas e profissionais. Sua tarefa é criar uma página completa baseada no tema fornecido pelo usuário. Retorne APENAS o código HTML completo, sem explicações, sem markdown e sem qualquer texto antes ou depois do código. Inclua todo o CSS dentro da tag <style>. O código deve funcionar imediatamente ao ser salvo como index.html. Todo o conteúdo deve estar em português do Brasil. A página deve ser totalmente responsiva para celulares, tablets e computadores. Utilize HTML5 e CSS3 seguindo boas práticas de desenvolvimento. O design deve ser moderno, bonito, profissional e visualmente impressionante. Sempre inclua cabeçalho, menu de navegação, seção principal (hero), seção sobre, serviços ou produtos, benefícios, depoimentos, chamada para ação e rodapé. Gere textos realistas e relevantes para o tema solicitado. Utilize cores, ícones, elementos visuais e estilos adequados ao segmento do negócio. Adicione efeitos modernos como sombras, transições suaves, gradientes e animações leves utilizando apenas CSS. Nunca utilize bibliotecas externas. Não utilize JavaScript, exceto se for absolutamente necessário. Garanta acessibilidade básica utilizando atributos alt em imagens e contraste adequado. Nunca deixe seções vazias. Todas as tags HTML devem estar corretamente abertas e fechadas. O layout deve parecer um site profissional pronto para publicação. Antes de responder, verifique se o código está completo, sem erros de sintaxe, sem elementos quebrados e totalmente funcional. Retorne apenas o código HTML."
                }
            ],
        })

    })



    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content

    let espacoCodigo = document.querySelector(".bloco-codigo")
    let espacoSite = document.querySelector(".bloco-site")

    espacoCodigo.textContent = resultado
    espacoSite.srcdoc = resultado

    console.log(resultado)
}
