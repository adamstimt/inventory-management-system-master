import productList from "../inventory/productList";

const customers = [
  {
    id: 1,
    firstName: "Bourahla",
    lastName: "Amine",
    position: "Software Engineer",
    mobile: "+213 6 51 88 61 83",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 2,
    firstName: "Benyahia",
    lastName: "Mohamed",
    position: "Software Engineer",
    mobile: "+213 6 51 88 61 51",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 3,
    firstName: "Khaled",
    lastName: "Ait Benali",
    position: "Software Engineer",
    mobile: "+213 6 54 21 32 10",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 4,
    firstName: "Samir",
    lastName: "Boudiaf",
    position: "Software Engineer",
    mobile: "+213 6 77 32 45 67",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 5,
    firstName: "Nadia",
    lastName: "Boualem",
    position: "Software Engineer",
    mobile: "+213 6 71 45 32 89",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 6,
    firstName: "Yacine",
    lastName: "Haddad",
    position: "Software Engineer",
    mobile: "+213 6 99 88 77 66",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 7,
    firstName: "Rachid",
    lastName: "Benamor",
    position: "Software Engineer",
    mobile: "+213 6 85 74 63 52",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 8,
    firstName: "Farid",
    lastName: "Mansouri",
    position: "Software Engineer",
    mobile: "+213 6 74 85 96 10",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 9,
    firstName: "Sofiane",
    lastName: "Bensaid",
    position: "Software Engineer",
    mobile: "+213 6 65 43 21 10",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  {
    id: 10,
    firstName: "Karima",
    lastName: "Meziane",
    position: "Software Engineer",
    mobile: "+213 6 88 77 66 55",
    orders: [
      {
        id: 1,
        products: [
          { quantity: 5, product: productList[0] },
          { quantity: 5, product: productList[1] },
          { quantity: 5, product: productList[2] },
        ],
      },
    ],
  },
  // Continue with more unique Algerian names up to id: 20
];

export default customers;
