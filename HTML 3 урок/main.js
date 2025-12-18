// let userName = "Иван"

// console.log(`Ваше имя, ${userName}`)


// result = confirm("Вам есть 18 лет")

// if (!result){
//     alert("покиньте сайт!!!")
// }


// let num1 = 89
// num1 = "Вася"

// let a = 2
// let b = "2"

// console.log(a===b)

// if (3=="3"){
//     console.log("True")
// }

// else if(){

// }

// else(){

// }

// num1 = prompt("Введите число")
// alert(num1*num1)

// let num1 = +prompt("Введите число 1");
// let num2 = +prompt("Введите число 2");

// num3 = (num1 + num2) / 2;

// alert(num3);

// let a = +prompt("Введите число");
// let b = +prompt("Введите число");

// let c = +promt("Введите число:");
// let d = +promt("Введите число:");

// let num1 = prompt("Введите длину квадрата");

// alert(num1*num1)


// const KM_TO_MILES = 0.621371;



// kilometers = +prompt("Введите расстояние в километрах:");

// miles = kilometers * KM_TO_MILE
       
// alert(`${miles} миль`);



// if (age>18){
//     console.log("welcome")
// }


// let userName 
// alert(userName ?? "default")



// num1 = +prompt("Введите число 1");
// num2 = +prompt("Введите число 2");
// num3 = +prompt("Введите число 3");
// num4 = +prompt("Введите число 4");
// num5 = +prompt("Введите число 5");




// max = num1;


// if (num2 > max) {
//     max = num2;
// }

// if (num3 > max) {
//     max = num3;
// }

// if (num4 > max) {
//     max = num4;
// }

// if (num5 > max) {
//     max = num5;

// console.log(`${max}`);

// const max = Math.max(num1, num2, num3, num4, num5);

// console.log(`Наибольшее число: ${max}`);




// let a = +prompt("Введите число a ");
// let b = +prompt("Введите число b ");

// if (a>b){
//     c=a
//     a=b
//     b=c
// }

// summa=a
// while (a++<= b) {
//     summa+=a  
// }

// console.log(summa)

// do{
//     n=prompt()
//     summa+=n
//     count++

// }while(n!=0)

// console.log(summa/count)


// for(создаем переменные; условие; что сделать после итерации)
// a = +prompt("Введите число a ");

// for(let i=a; i>=0 ; i--){
//     console.log(i);
// }

// for(i=0; i<b ; i--){
//     console.log(i)
// }

// let a = +prompt("Введите число");

// for(let i=a; i>=0 ; i--){
//      console.log(i);
//  }

// function range(number, min, max) {
//     return number >= min && number <= max;
// }


// const number = parseFloat(prompt("Введите число:"));
// const result = isInRange(num, 10, 50);
// console.log(result); 

// function range(number, min, max){
//     return number>= min && number <= max;
// }

// const number = parseFloat(promt("Введите число: "))



// function swap(a, b) {
//     return [b, a]; // Возвращаем массив с переставленными значениями
// }

// let min1 = +prompt("Введите начало 1-го диапазона: ");
// let max1 = +prompt("Введите конец 1-го диапазона: ");
// let min2 = +prompt("Введите начало 2-го диапазона: ");
// let max2 = +prompt("Введите конец 2-го диапазона: ");

// let num = +prompt("Введите число");

// if (min1 > max1) {
//     [min1, max1] = swap(min1, max1); // Деструктуризация для присвоения новых значений
// }

// console.log(min1 + " | " + max1);



//Ключ,Объект


// let student = {

//     "name" : "Ivan",
//     "age" : 23
// }

// // student["marks"] = [5,4,5,6]

// console.log(student)

// console.log("name")

// for (let key in student){
//     console.log(student[key])
// }

// delete student.age

// for (let key in student){
//     console.log(key + ":" + student[key])
// }



// let student = {

//     "name" : "Ivan",  

// }

// student["rus"] = 3
// student["math"] = 4
// student["history"] = 5
// student["english"] = 5

// let sum = 0

// let count = 0

// console.log(student)

// for (let key in student) {  
//     if (typeof student[key] === 'number') {
//         sum += student[key]    
//         count++
//     }
// }

// average = sum/count
// console.log(average)

// console.log(`${student.name} : ${sum/count}`)

// let student = {
//     "name" : "Ivan",
//     "marks" : [4,5,3,4,5],
//     "address" : {
//         "city" : "Moscow",
//         "street" : "Lenina",
//         "num" : "3"
//     }
// }

// function show(student){
//     for (let key in student){
//         if (key == "address"){
//             for (j in student[key]){
//                 console.log(`${j} - ${student[key][j]}`)
//             }
                       
//         }
//        else console.log(`${key} - ${student[key]}`)
//     }
// }
// // function studentInfo(student){
// //     console.log("Информация о студенте: ");
// //     console.log(`Имя : ${student.name}`);
// //     console.log(`Оценки: ${student.marks.join(", ")}`);
// //     console.log(`Адресс`);
// //     console.log(    `Город : ${student.address.city}`);
// //     console.log(    `Улица: ${student.address.street}`);
// //     console.log(    `Номер дома : ${student.address.num}`);
// // }

// // studentInfo(student)

// show(student)

// student2 = student
// student2.name = "Mark"
// student2.address.num = "7"

// delete student2.marks

// show(student2)


// console.log(student.marks[0])

// console.log(student2.marks? student2.marks: 'оценок нет')


// let json = "[{\"name\":\"Иван Иванов\",\"address\":{\"city\":\"Санкт-Петербург\",\"street\":\"Невский проспект\",\"house_number\":\"55\"},\"gender\":\"Мужской\",\"salary\":70000},{\"name\":\"Анна Смирнова\",\"address\":{\"city\":\"Казань\",\"street\":\"Большая Красная\",\"house_number\":\"12\"},\"gender\":\"Женский\",\"salary\":65000},{\"name\":\"Сергей Кузнецов\",\"address\":{\"city\":\"Краснодар\",\"street\":\"Головатого\",\"house_number\":\"48\"},\"gender\":\"Мужской\",\"salary\":55000},{\"name\":\"Елена Петрова\",\"address\":{\"city\":\"Новосибирск\",\"street\":\"Советская\",\"house_number\":\"15\"},\"gender\":\"Женский\",\"salary\":60000},{\"name\":\"Дмитрий Васильев\",\"address\":{\"city\":\"Ростов-на-Дону\",\"street\":\"Дмитриевская\",\"house_number\":\"22\"},\"gender\":\"Мужской\",\"salary\":58000}]"

// let employes = JSON.parse(json)
// console.log(employes)

function genderFilter(employes, gender){
    for (let employee in employes){
       if (employees[employee]['gender'] == gender){
        console.log(employees[employee])
       }
    }
}
    
let json = "[{\"name\":\"Иван Иванов\",\"address\":{\"city\":\"Санкт-Петербург\",\"street\":\"Невский проспект\",\"house_number\":\"55\"},\"gender\":\"Мужской\",\"salary\":70000},{\"name\":\"Анна Смирнова\",\"address\":{\"city\":\"Казань\",\"street\":\"Большая Красная\",\"house_number\":\"12\"},\"gender\":\"Женский\",\"salary\":65000},{\"name\":\"Сергей Кузнецов\",\"address\":{\"city\":\"Краснодар\",\"street\":\"Головатого\",\"house_number\":\"48\"},\"gender\":\"Мужской\",\"salary\":55000},{\"name\":\"Елена Петрова\",\"address\":{\"city\":\"Новосибирск\",\"street\":\"Советская\",\"house_number\":\"15\"},\"gender\":\"Женский\",\"salary\":60000},{\"name\":\"Дмитрий Васильев\",\"address\":{\"city\":\"Ростов-на-Дону\",\"street\":\"Дмитриевская\",\"house_number\":\"22\"},\"gender\":\"Мужской\",\"salary\":58000}]"

let employees = JSON.parse(json).employees
genderFilter(employes, "Мужской")