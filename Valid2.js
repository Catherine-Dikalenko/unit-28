class Valid2 extends Valid {
    constructor(email, password) {
        super(email, password);
        this.error_message = '';
    }
    validate() {
        this.error_message = ''
        super.validate();
        if (this.isValid === false) {
            this.error_message = 'password error';
            return this.isValid;
        }
        else {
            if (this.email === '') {
                this.isValid = false;
                this.error_message = 'error email'
                return this.isValid;
            }
        }
        return this.isValid;
    }
}