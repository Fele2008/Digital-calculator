function getValue(value){
    document.getElementById('output').value +=value;
   }

   function calculate() {
    let equation = document.getElementById('output').value;
    let answer = eval(equation)
    document.getElementById('output').value = answer;

   }
   function reset() {
  let output = document.getElementById('output');
  let interval = setInterval(() => {
    output.value = output.value.slice(0, -1); 
    if (output.value.length === 0) {
      clearInterval(interval); 
    }
  }, 100);
}
