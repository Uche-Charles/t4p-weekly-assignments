console.log("Hello User!");

let  Year = 2000;

if (Year % 100 || Year % 400) {
    console.log('February = 29days'); 
} else if (Year % 4 === 0) {
    console.log('February = 29days')
}