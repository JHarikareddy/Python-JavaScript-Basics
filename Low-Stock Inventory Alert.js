function getLowStockItems(inventory, threshold) {

  let result = [];
//checking low stock
  for (let item of inventory) {
    if (item.quantity <= threshold) {
      result.push(item);
    }
  }
//sort by quantity

  result.sort((a,b)=>a.quantity-b.quantity);
//map to print the items

  return result.map(item => item.name);
}