const quizData = [

{
question: "❤️ Enakku endha maari place romba pudikkum?",
options: [
"🏔️ Hill Station",
"🏖️ Beach",
"🌆 City",
"🎡 Amusement Park"
],
answer: 0
},

{
question: "🍛 Enakku romba pidicha food edhu?",
options: [
"🍝 Pasta",
"🍜 Maggi",
"🍛 Briyani",
"🥞 Dosa"
],
answer: 2
},

{
question: "💖 Enakku romba pudicha thing edhu?",
options: [
"👗 Dresses",
"💄 Makeup Things",
"💰 Earrings",
"📿 Chains"
],
answer: 2
},

{
question: "🖤 Enakku romba pidicha colour edhu?",
options: [
"💙 Blue",
"🖤 Black",
"💗 Pink",
"❤️ Red"
],
answer: 1
},

{
question: "🏞️ Namma rendu perum first trip pona, naan enga poga aasai paduven?",
options: [
"🏔️ Ooty",
"🌸 Kodaikanal",
"🌊 Goa",
"🏕️ Yercaud"
],
answer: 1
}

];


let currentQuestion = 0;
let score = 0;

function startQuiz(){

document.getElementById("welcome").style.display="none";
document.getElementById("quiz").style.display="block";

loadQuestion();

}

function loadQuestion(){

let q = quizData[currentQuestion];

document.getElementById("question").innerHTML=q.question;

let optionsHTML="";

q.options.forEach((option,index)=>{

optionsHTML += `
<button class="optionBtn" onclick="selectAnswer(${index})">
${option}
</button>
`;

});

document.getElementById("options").innerHTML=optionsHTML;

}

function selectAnswer(index){

if(index===quizData[currentQuestion].answer){
score+=25;
}

currentQuestion++;

if(currentQuestion<quizData.length){

loadQuestion();

}
else{

showResult();

}

}

function showResult(){

document.getElementById("quiz").style.display="none";
document.getElementById("result").style.display="block";

let count=0;

let timer=setInterval(()=>{

count++;

document.getElementById("score").innerHTML=
"Love Score ❤️ "+count+"%";

if(count>=100){

clearInterval(timer);

}

},25);

}

function showMemory(){

document.getElementById("result").style.display="none";

document.getElementById("memory").style.display="block";

window.scrollTo({
top:0,
behavior:"smooth"
});

}