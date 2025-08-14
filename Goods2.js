class Goods2 extends Goods {
    constructor(name, price, image, count, sale) {
        super(name, price, image, count)
        this.sale = sale;
    }
    draw() {
        const div = super.draw();
        if (this.sale) {
            let s = document.createElement('h2');
            s.textContent = 'Pаспродажа';
            div.append(s);
        }
        return div;
    }
}

// const goods_2 = new Goods2('apple', 23.5, 'https://cdn0.iconfinder.com/data/icons/fruity-3/512/Apple-48.png', 400, true);
// console.log(goods_2);