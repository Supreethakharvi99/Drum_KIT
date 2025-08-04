const drumLength = document.querySelectorAll('.drum').length;
console.log(drumLength);

for(let i=0;i<drumLength;i++){
    document.querySelectorAll('.drum')[i].addEventListener('click', function(e){
        makeNoise(this.innerHTML);
        animatingButtons(this.innerHTML);
     })
}

function makeNoise(key){
    switch(key){
        case "w":
            const tom1 = new Audio("./Audio/audio1.flac")
            tom1.play();
            break;
            case "a":
            const tom2 = new Audio("./Audio/audio2.wav")
            tom2.play();
            break;
            case "s":
            const tom3 = new Audio("./Audio/audio3.wav")
            tom3.play();
            break;
            case "d":
            const tom4 = new Audio("./Audio/audio4.wav")
            tom4.play();
            break;
            case "j":
            const tom5 = new Audio("./Audio/audio1.flac")
            tom5.play();
            break;
            case "k":
            const tom6 = new Audio("./Audio/audio2.wav")
            tom6.play();
            break;
            case "l":
            const tom7 = new Audio("./Audio/audio3.wav")
            tom7.play();
            break;
           
    }

}

function animatingButtons(key){
    const activeButton = document.querySelector(`.${key}`);
    console.log(activeButton);
    activeButton.classList.add("pressed");
    setTimeout(() => {
        activeButton.classList.remove("pressed");
    } ,500)
}