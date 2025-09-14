import { add } from './utility.js';
const x = 2;
const y = 3;
console.log(add(x,y));
const person = {
    test(){
       // var self = this;
        setTimeout(() => {
            console.log(this);
        },2000);  
        setTimeout(function(){
            console.log(this);
        },2000);
    },
};
 person.test();

 const courses = ['JavaScript','ReactJS','Angular','NodeJS'];
 const newCourses = courses.map((c)=>{
    return `<li>${c}</li>`;
 });

 console.log(newCourses);

 const seriese = [1,2,3,4,5,6,7,8,9,10];
 const num = 50;
 const table = seriese.map(n => n * num);
 console.log(table);
