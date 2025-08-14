class Valid {
    constructor(email, password) {
        this.email = email;
        this.password = password;
        this.isValid = false;
    }
    validate() {
        this.isValid = false;
        if (this.password.length > 6) {
            this.isValid = true;
            return this.isValid;
        }
        else {
            this.isValid = false;
            return this.isValid;
        }
    }
}

// const valid_1 = new Valid('adhldak@gmail.com', 'weuxosGDm519')
// console.log(valid_1);