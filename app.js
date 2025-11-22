const weightElem = document.querySelector('#weight');
const heightElem = document.querySelector('#height');
const container = document.querySelector('.container');
const descElem = document.querySelector('.desc');
const bmiElem = document.querySelector('.bmi');
const bmiCategoryElem = document.querySelector('.bmi-category');

let bmiMetric;
function calBMI(){
    let weight = parseFloat(weightElem.value);
    let height = parseFloat(heightElem.value);
    if (!height || height == 0 || !weight || isNaN(weight)) {
        bmiCategoryElem = null;
        return;
    }
    let bmi = weight/(height*height);
    bmiMetric = (bmi * 10000).toFixed(1);
}

function checkCategory(value){
    if(isFinite(value)){
        if(value >= 30.0){
            bmiCategoryElem.style.color = '#b00';
            bmiElem.style.color = '#b00';
            bmiElem.style.borderColor = '#b00';
            return "obese";
        }
        else if(value >= 25.0 && value <= 29.9){
            bmiCategoryElem.style.color = '#8a4f02';
            bmiElem.style.color = '#8a4f02';
            bmiElem.style.borderColor = '#8a4f02';
            return "Overweight";
        }
        else if(value >= 18.5 && value <= 24.9){
            bmiCategoryElem.style.color = '#2ca1bc';
            bmiElem.style.color = '#2ca1bc';
            bmiElem.style.borderColor = '#2ca1bc';
            return "Normal";
        }
        else if(value <= 18.4){
            bmiCategoryElem.style.color = '#625301';
            bmiElem.style.color = '#625301';
            bmiElem.style.borderColor = '#625301';
            return "Underweight";
        }
        else{
            bmiCategoryElem.style.color = 'color';
            return ``;
        }
    }
}

function updateUI(){
    calBMI();
    if(isFinite(bmiMetric)){
        bmiElem.innerHTML = bmiMetric;
    }
    bmiCategoryElem.innerHTML = checkCategory(bmiMetric);

}
container.addEventListener('input', updateUI);