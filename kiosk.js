
// Kiosk Inventory

const inventory = [
  { name: "Rice", price: 2000, quantity: 10 },
  { name: "Sugar", price: 1500, quantity: 15 },
  { name: "Milk", price: 1200, quantity: 8 },
  { name: "Spaghetti", price: 800, quantity: 20 },
  { name: "Groundnut Oil", price: 3500, quantity: 5 }
];

// Function to display all items
function showInventory(items) {
  console.log("\n===== KIOSK INVENTORY =====");

  items.forEach(function (item) {
    console.log(
      `${item.name}: ₦${item.price}, Quantity: ${item.quantity}`
    );
  });
}

// Function to restock an existing item
function restock(items, name, quantity) {
  if (quantity <= 0 || !Number.isInteger(quantity)) {
    return "Error: Quantity must be a positive whole number.";
  }

  const item = items.find(function (product) {
    return product.name.toLowerCase() === name.toLowerCase();
  });

  if (!item) {
    return `${name} was not found in the inventory.`;
  }

  item.quantity += quantity;

  return `${item.name} successfully restocked. New quantity: ${item.quantity}`;
}

// Function to list items from cheapest to dearest
function listByPrice(items) {
  return [...items].sort(function (a, b) {
    return a.price - b.price;
  });
}

// Display original inventory
showInventory(inventory);

// Restock items
console.log("\n===== RESTOCK RESULTS =====");
console.log(restock(inventory, "Rice", 10));
console.log(restock(inventory, "Milk", 5));
console.log(restock(inventory, "Sugar", 20));

// Display updated inventory
showInventory(inventory);

// Display items from cheapest to dearest
console.log("\n===== CHEAPEST TO DEAREST =====");

const sortedItems = listByPrice(inventory);

sortedItems.forEach(function (item) {
  console.log(`${item.name}: ₦${item.price}`);
});
