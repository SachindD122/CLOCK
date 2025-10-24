let houre = document.querySelector('.houre');
let minutes = document.querySelector('.minutes');
let secoands = document.querySelector('.seconads');


function colck() {
 setTimeout(colck, 1000);
 let couuretDate = new Date();
 let gethoure = couuretDate.getHours();
 let houredeg = (gethoure / 12) * 390;
 houre.style.transform = `rotate(${houredeg}deg)`;

 let getminutes = couuretDate.getMinutes();
 let getminutesDeg = (getminutes / 60) * 390;
 minutes.style.transform = `rotate(${getminutesDeg
  }deg)`

 let getsecoands = couuretDate.getSeconds();
 let getsecoandsDeg = (getsecoands / 60) * 360;
 secoands.style.transform = `rotate(${getsecoandsDeg}deg)`
}
colck();