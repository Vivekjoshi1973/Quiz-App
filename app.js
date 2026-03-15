//making an array of objects 
const questions=[
    {
        'que':'Which of the following is a markup language?',
        'a':'HTML',
        'b':'CSS',
        'c':'JavaScript',
        'd':'PHP',
        'correct':'a'
    },

    {
        'que':'What year was JavaScript launched?',
        'a':'1998',
        'b':'1995',
        'c':'1994',
        'd':'none of the above',
        'correct':'b'
    },
    {
        'que':'What does CSS stands for?',
        'a':'Hypertext Markup Language',
        'b':'Cascading Style Sheet',
        'c':'Jason Object Notation',
        'd':'None of the above',
        'correct':'b'
    }

]
// to load question one by one and decides first question 
let index=0;
let total =questions.length;
let right=0;
let wrong=0;
// passing variable inside selector 
const quesBox=document.getElementById("quesBox");
// for selecting all inputs 
const optionInputs=document.querySelectorAll(".options");
// load question one by one  step 1
const loadQuestion = () => {
    // checking index it out of bound or not step 3
    if(index===total){
        return endQuiz();
    }

    reset();
    const data =questions[index];
    console.log(data);
    // with the help of template literals we can use variables inside strings and it is a method of taking input as well 
    quesBox.innerText=`${index+1}) ${data.que}`;
    // selecting next input and then putting data in its next sibling element 
    optionInputs[0].nextElementSibling.innerText=data.a;
    optionInputs[1].nextElementSibling.innerText=data.b;
    optionInputs[2].nextElementSibling.innerText=data.c;
    optionInputs[3].nextElementSibling.innerText=data.d;


}
// gettting answer from a function  and submitting it step2 
const submitQuiz = () => {
    // compairing checked value and correct answer 
    const data=questions[index];
    const ans=getAnswer();
    if(ans==data.correct){
        right++;

    }else{
        wrong++;
    }
    // increasing index to come to next question 
    index++;
    // here it is checking is out of bund or not 
    loadQuestion();
     
    return;

}
// iterate all the answers
const getAnswer = () => {
    let answer;
    optionInputs.forEach(
        
        // it gives us all inputs one by one 
        (input) => {
            if(input.checked) {
                console.log("yes");
                answer= input.value;
                // it will return the current function 
            }
                
        }
    )
    // return get answer 
    return answer;

}
// for making new question unchecked 
const reset = () => {
    optionInputs.forEach(
        (input) => {
            input.checked=false;

        }
    )

}
// end quiz and declare result step4
const endQuiz = () => {
    document.getElementById("box").innerHTML=`
    <h3>Thank you for palying the quiz</h3>
    <h2>${right} / ${total} are correct </h2>
    
    `
}
// initial call
loadQuestion();
