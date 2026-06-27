import habitos from './assets/sw-book.jpg'
import felizes from './assets/eva.jpg'
import './App.css'
import Card from './components/Card'
import maldicao from './assets/amaldicao.jpg'
import erauma from './assets/eraumavez.jpg'
import principe from './assets/oprincipecruel.jpg'
import reipeverso from './assets/oreiperverso.jpg'
import rainha from './assets/arainhadonada.jpg'

function App() {


  
return (
<>
 <Card book={principe} title="O Principe Cruel"
  description="Jude tinha apenas sete anos quando seus pais foram brutalmente assasinados e ela e as irmãs levadas para viver no traiçoeiro Reino das Fadas. Dez anos depois, tudo o que Jude quer é se encaixar, mesmo sendo uma garota mortal. Mas todos os feéricos parecem desprezar os humanos... Especialmente o príncipe Cardan, o mais jovem e mais perverso dos filhos do Grande Rei de Elfhame."
  quant= "5"
  texto="Compre aqui" 
  autor="Holly Black"
   />
<Card book={reipeverso} title="O Rei Perverso"
  description="Agora, Cardan é o Grande Rei. Judé é a mão por trás do trono. Cinco meses já se passaram, e ela não conseguiu fazer nada além de dar algumas ordens banais ao rei."
  quant= "5"
  texto="Compre aqui" 
  autor="Holly Black"

   /><Card book={rainha} title="A rainha do Nada"
  description="Ele será a destruição da coroa e a ruína do trono.
  O poder é mais fácil de adquirir do que de manter. Jude aprendeu a lição mais difícil de sua vida quando abdicou do controle do Rei Cardan em troca de um poder imensurável."
  quant= "5"
  texto="Compre aqui" 
  autor="Holly Black"
   />

<Card book ={erauma} title= "Era Uma Vez um Coração partido"
description = "Criada na loja de antiguidades de seu querido pai, cercada por lendas de seres poderosos e imortais, Evangeline Raposa cresceu acreditando em histórias de amores verdadeiros e em finais felizes."
quant ="5"
texto="Compre Aqui"
autor="Stephanie Garden"
 />


<Card book={felizes} title="A Balada dos Felizes para Nunca"
  description="Após ser traída por Jacks, o Príncipe de Copas, Evangeline Raposa jura nunca mais confiar nele. Depois de ter descoberto a própria magia, ela acredita que poderá usá-la para restaurar sua chance de um “felizes para sempre”."
  quant ="5"
  texto="Compre aqui" 
  autor="Stephanie Garben"
/>

<Card book={maldicao} title ="A Maldição do Verdadeiro Amor"
description="Uma garota.
Dois vilões.
E a mortal batalha por um felizes para sempre!
Ao se aventurar pelo Magnifico Norte, Evangeline Raposa continuava em busca de seu final feliz. Após acordar sem se recordar do passado, ela se vê casada com Apollo e o lendário castelo do príncipe é, aparentemente, sua nova morada."
quant ="5"
texto="Compre aqui"
autor="Stephanie Garden" />


    </> 
  )
}

export default App

