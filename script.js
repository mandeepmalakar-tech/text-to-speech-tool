const speakBtn = document.getElementById('speakBtn');
const userInputText = document.getElementById('inputBox');
speakBtn.addEventListener("click", () => {
    if(userInputText.value !== ''){
        const speech = new SpeechSynthesisUtterance(userInputText.value);
        speechSynthesis.speak(speech);
        setTimeout(() => {
            userInputText.value = "";
        },1000)
    }else{
        alert('Please enter some text to speech.');
    }
})

