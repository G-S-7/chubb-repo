import { Service } from '@angular/core';

@Service()
export class Library {
    availableBooks = 50;
    getAvailableBooks(){return this.availableBooks};
    addBooks(quantity:number){if(quantity>0)this.availableBooks+=quantity;}
    borrowBooks(quantity:number){if(this.availableBooks>=quantity) this.availableBooks-=quantity;}
    returnBooks(quantity:number){this.availableBooks+=quantity;}
    isAvailable(quantity:number){return this.availableBooks>=quantity;}
}
