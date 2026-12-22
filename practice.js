//console.log("你好,Javascript");
//第一题
const name = "linting";
console.log("你好"+name);
//第二题
let num1 = 8;
let num2 = 7;
let result = num1+num2;
console.log(result);
//第三题
const days =[40,60,75];
console.log(days.length);
//第四题
console.log(days[1]);
//第五题
const me = {name :"linting", minute:60};
console.log(me.name);
console.log(me.minute);
//第6题
let minutes = 40;
if(minutes>=60){console.log("达标")}else{console.log("不达标")}
//第7题
for(let i = 0; i<5; i++){
    console.log(i+1)
}
//第8题
function double(n){
    return n*2
}
console.log(double(7));
//第9题
function sum(list){
    let result = 0;
    for(let i =0; i<list.length; i++){
        result+=list[i];
    }
    return result;
}
console.log(sum([40,60,75]))
//第10题
const goals = [
  { name: "本地文件整理软件", done: true },
  { name: "数字化风险管控系统", done: false }
];
for (const goal of goals){
    if(goal.done){
        console.log(goal.name+"已完成");
    }
    else{
        console.log(goal.name+"未完成");
    }
}