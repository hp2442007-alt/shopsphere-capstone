const STORAGE_KEY = "shopsphere-cart-v1";
export function getCart(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||[]}catch{return []}}
export function saveCart(cart){localStorage.setItem(STORAGE_KEY,JSON.stringify(cart));window.dispatchEvent(new CustomEvent("cartchange"))}
export function addToCart(id,qty=1){const cart=getCart();const found=cart.find(item=>item.id===id);if(found)found.qty+=qty;else cart.push({id,qty});saveCart(cart)}
export function updateQty(id,qty){const cart=getCart().map(item=>item.id===id?{...item,qty}:item).filter(item=>item.qty>0);saveCart(cart)}
export function removeFromCart(id){saveCart(getCart().filter(item=>item.id!==id))}
export function cartCount(){return getCart().reduce((sum,item)=>sum+item.qty,0)}
