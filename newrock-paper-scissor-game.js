// object score to keep track of all the scores 
const score ={
    wins:0,
    losses:0,
    ties:0
}
// getItem gets a value out of local storage and dispaly in console
const Score = (JSON.parse(localStorage.getItem('score')))
//making the scores to appear on the page
updateScoreElement()
 function playGame(playerMove){
     
    const computerMove = pickComputerMove()

      let results = ''
    if(playerMove === 'Scissors'){
        if(computerMove === 'Rock'){
        results = 'You lose.'
    }else if(computerMove === 'Paper'){
        results = 'You Win.'
    }else if(computerMove === 'Scissors'){
        results = 'Tie.'
    }
    }
    else if(playerMove === 'Paper'){
        if(computerMove ==='Rock'){
        results = 'You Win.'
    }else if(computerMove === 'Paper'){
        results = 'Tie.'
    }else if(computerMove === 'Scissors'){
        results = 'You lose.'
    }
    } 
    
    else if(playerMove ==='Rock'){
        if(computerMove ==='Rock'){
        results = 'Tie.'
    }else if(computerMove === 'Paper'){
        results = 'You lose.'
    }else if(computerMove === 'Scissors'){
        results = 'You Win.'
    }
    //JSON javascript OBJECT NOTATION USED WHEN WE SEND DATA BETWEEN COMPUTERS AND WHEN WE WANT TO STORE DATA
    }
    // updating the score
    if(results === 'You Win.'){
        //updating the score by 1
        score.wins += 1
    }else if(results === 'You lose.'){
        score.losses += 1
    }else if (results === 'Tie.'){
        score.ties += 1
    
    }  
    // storing result in localstorage 
    //to store a value in localstorage, it has a method called setItem
    localStorage.setItem('score', // since our score is an object but localstorage only accepts stringd]s, we will convert our object t a string using json
    JSON.stringify(score))
updateScoreElement()
    //display results
    console.log(playerMove)
    console.log(computerMove)
    document.querySelector('.js-results').innerHTML=results
document.querySelector('.js-moves').innerHTML = `You 
<img src="images/${playerMove}-emoji.jpg" alt="" class="move-icon"> 
<img src="images/${computerMove}-emoji.jpg" alt="" class="move-icon"> Computer`
console.log('hey')
//aince we don't want our results to be displayed in a popup anymore, it is not more neccessary 
//but notice that if you put the alert before the dom code its wonts work you will only see a popup
   // alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${results} wins:${score.wins},losses:${score.losses},ties:${score.ties}`)
    
    }
    function updateScoreElement(){
        document.querySelector('.js-score').innerHTML = `wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`
    }

function pickComputerMove(){
    //genrating random numbers
    const randomNumber = Math.random()
    let computerMove = ''
    if(randomNumber >=0 && randomNumber<1/3){
        computerMove = 'Rock'
    }else if(randomNumber>=1/3 && randomNumber<2/3){
        computerMove = 'Paper'

    }else if(randomNumber>=2/3 && randomNumber<1){
        computerMove = 'Scissors'
    }
// returning computerMove for it to be access out of the function def but not making it a global variable
    return computerMove
}

/*

 const product ={
    name:"socks",
    price: 1000
}
console.log(product)
console.log(product.name)
product.name = "cotton socks";
console.log(product.name)
console.log(JSON.stringify(product))
const jsonstring = JSON.stringify(product)
console.log(JSON.parse(jsonstring))*/