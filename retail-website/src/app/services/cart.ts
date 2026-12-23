import { Service } from '@angular/core';

@Service()
export class Cart {
    cartItems: any[] = [];
    addToCart(product:any){
        const existing = this.cartItems.find(
    item => item.product.name === product.name
  );

  if (existing) {
    existing.quantity++;
  } else {
    this.cartItems.push({
      product,
      quantity: 1
    });
  }
    }
    increaseQuantity(index:number){
        const item = this.cartItems[index];
        if(item){
            item.quantity++;
        }
    }
    decreaseQuantity(index:number){
        const item = this.cartItems[index];
        if(item){
            item.quantity--;
            if(item.quantity === 0){
                this.cartItems.splice(index, 1);
            }
        }
    }
     getCartItems(){
      console.log(this.cartItems);
        return this.cartItems.map(item=>({...item.product, quantity:item.quantity}));

    }
    getTotal(){
        return this.cartItems.reduce(
        (acc, item)=>acc+item.product.price*item.quantity, 0);
    }
    removeFromCart(index: number){
        this.cartItems.splice(index, 1);
    }
}
