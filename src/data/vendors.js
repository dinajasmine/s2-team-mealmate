const vendors = [
  {
    id: "kafe-maryam",
    name: "Kafe Mahallah Maryam",
    location: "Mahallah Maryam, Central Facility",
    openHours: "7:00 am - 10:00 pm",
    isOpen: true,
    menu: [
      {
        id: "mar-1",
        name: "Nasi Kerabu Ayam",
        description: "...",
        price: 7.5,
        category: "Rice",
        available: true,
      },
      {
        id: "mar-2",
        name: "Nasi Lemak Ayam",
        description: "...",
        price: 7.5,
        category: "Rice",
        available: true,
      },
      {
        id: "mar-3",
        name: "Air Lemon Ais",
        description: "...",
        price: 2.5,
        category: "Drinks",
        available: false,
      },
    ],
  },
  {
    id: "kafe-aminah",
    name: "Kafe Mahallah Aminah",
    location: "Mahallah Aminah, Ground Floor",
    openHours: "8:00 am - 9:00 pm",
    isOpen: true,
    menu: [
      {
        id: "ami-1",
        name: "Nasi Ayam Penyet",
        description: "Smashed fried chicken with sambal and rice",
        price: 9,
        category: "Rice",
        available: true,
      },
      {
        id: "ami-2",
        name: "Air Bandung",
        description: "Rose syrup with milk",
        price: 3,
        category: "Drinks",
        available: true,
      },
    ],
  },
];
export default vendors;