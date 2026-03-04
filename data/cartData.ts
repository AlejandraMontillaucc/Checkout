// data/cartData.ts

export interface CartItemType {
  id: number;
  name: string;
  ref: string;
  color: string;
  quantity: number;
  price: number;
  image: string;
}

export const cartItems: CartItemType[] = [
  {
    id: 1,
    name: "Denim T-Shirt",
    ref: "Ref. 007197456",
    color: "Blue",
    quantity: 2,
    price: 7500,
    image: "/images/denim-tshirt.png",
  },
  {
    id: 2,
    name: "Denim Pants",
    ref: "Ref. 011015233",
    color: "Blue",
    quantity: 3,
    price: 9000,
    image: "/images/denim-pants.png",
  },
  {
    id: 3,
    name: "Sony Smartwat...",
    ref: "Ref. 004822981",
    color: "Black",
    quantity: 1,
    price: 24500,
    image: "/images/smartwatch.png",
  },
  {
    id: 4,
    name: "Cognac Oxford",
    ref: "Ref. 035772962",
    color: "Brown",
    quantity: 1,
    price: 4500,
    image: "/images/oxford.png",
  },
];