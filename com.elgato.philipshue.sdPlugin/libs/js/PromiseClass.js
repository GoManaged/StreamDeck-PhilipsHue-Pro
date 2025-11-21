class PromiseClass {

    #promise = null;

    #resolve = (value) => void 0;

    #reject = (reason) => {};

    constructor () {
        this.#promise = new Promise((resolve, reject) => {
            this.#resolve = resolve;
            this.#reject = reject;
        });
    }

      get promise() {
        return this.#promise;
    }

    reject(reason) {
        if(this.#reject) {
            this.#reject(reason);
        }
    }

    resolve(value) {
        if(this.#resolve) {
            this.#resolve(value);
        }
    }
}

if(typeof module!== 'undefined' && module.exports) {
    module.exports = PromiseClass;
}

