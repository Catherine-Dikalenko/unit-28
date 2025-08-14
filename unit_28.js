//  Задания юнита расположены на сайте.
// const watermelon = new Goods2('watermelon', 15, 'https://cdn1.iconfinder.com/data/icons/fruit-136/64/Fruit_iconfree_Filled_Outline_watermelon-healthy-organic-food-fruit_icon-48.png', 2000)
// document.querySelector('.out-3').append(watermelon.draw());

// const goods_7 = new Goods2('apple', 23.5, 'https://cdn0.iconfinder.com/data/icons/fruity-3/512/Apple-48.png', 400, true);
// console.log(goods_7);
// // И теперь выведем на страницу
// document.querySelector('.out-7').append(goods_7.draw());


// const v1 = new Valid('test@ua.ua', 'qwertyu');
// console.log(v1.validate());
// console.log(v1.isValid);

// const v2 = new Valid('test@ua.ua', 'qwe');
// console.log(v2.validate());
// console.log(v2.isValid);


const v12 = new Valid2('test@ua.ua', 'qwertyu');
console.log(v12.validate());
console.log(v12.isValid);
console.log(v12.error_message);

const v13 = new Valid2('test@ua.ua', 'qwe');
console.log(v13.validate());
console.log(v13.isValid);
console.log(v13.error_message);

const v14 = new Valid2('', 'qwertyu');
console.log(v14.validate());
console.log(v14.isValid);
console.log(v14.error_message);