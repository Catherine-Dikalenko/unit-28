class Goods {
    constructor(name, price, image, count) {
        this.name = name;
        this.price = price;
        this.image = image;
        this.count = count;
    }
    draw() {
        const goodsDiv = document.createElement('div');
        goodsDiv.classList.add('goods');

        const title = document.createElement('h1');
        title.textContent = this.name;

        const priceP = document.createElement('p');
        priceP.classList.add('price');
        priceP.textContent = this.price;

        const img = document.createElement('img');
        img.src = this.image;
        img.alt = this.name;

        goodsDiv.appendChild(title);
        goodsDiv.appendChild(priceP);
        goodsDiv.appendChild(img);

        return goodsDiv;
    }
}

// const goods_1 = new Goods('apple', 23.5);
// console.log(goods_1);

// const goods_1 = new Goods('apple', 23.5, 'https://cdn0.iconfinder.com/data/icons/fruity-3/512/Apple-48.png', 400);
// console.log(goods_1);

// const goods_1 = new Goods('apple', 23.5, 'https://cdn0.iconfinder.com/data/icons/fruity-3/512/Apple-48.png', 400);
// console.log(goods_1);
// // И теперь выведем на страницу
// document.querySelector('.out-3').append(goods_1.draw());

// const goods_2 = new Goods('peach', 40, 'https://cdn1.iconfinder.com/data/icons/fruit-136/64/Fruit_iconfree_Filled_Outline_peach-healthy-organic-food-fruit_icon-48.png', 500)
// document.querySelector('.out-3').append(goods_2.draw());