function calculateBMI(){
    let weightInput=prompt("Enter Your Weight (kg)");
    let heightInput=prompt("Enter Your Height (cm)");

    let weight=parseFloat(weightInput);
    let heightCm=parseFloat(heightInput);

    let height= heightCm/100;
    let bmi= weight/(height*height);

    let details = "";

    if (bmi < 18.5) {
        details = "Underweight";
    } else if (bmi >= 18.5 && bmi < 25) {
        details = "Normal weight";
    } else if (bmi >= 25 && bmi < 30) {
        details = "Overweight";
    } else {
        details = "Obesity";
    }

    document.getElementById("result").innerHTML =` Your BMI is: ${bmi.toFixed(2)}`;
    document.getElementById("result2").innerHTML=`${details}`
}