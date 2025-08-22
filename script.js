function calculateBMI(){
    let weightInput=prompt("Enter Your Weight (kg)");
    let heightInput=prompt("Enter Your Height (cm)");

    let weight=parseFloat(weightInput);
    let heightCm=parseFloat(heightInput);

    let height= heightCm/100;
    let bmi= weight/(height*height);

    document.getElementById("result").innerHTML =` Your BMI is: ${bmi.toFixed(2)}`;
}