function summarizeWorkOrders(workOrders) {

  let total = workOrders.length;
  let open = 0;
  let closed = 0;
  let totalHours = 0;

  for (let i = 0; i < workOrders.length; i++) {
//count for open orders
    if (workOrders[i].status === "OPEN") {
      open++;
    }
//count for closed orders

    if (workOrders[i].status === "CLOSE") {
      closed++;
    }
//adding labour hours

    totalHours += workOrders[i].labourHours;
  }
//calculating average labour hours

  let avgLabourHours = Number((totalHours / total).toFixed(1));
//returning the result
  return {
    total: total,
    open: open,
    closed: closed,
    avgLabourHours: avgLabourHours
  };
}

const wos = [
  {id:"WO1001", status:"OPEN", labourHours:3.5},
  {id:"WO1002", status:"CLOSE", labourHours:6.0},
  {id:"WO1003", status:"OPEN", labourHours:2.0}
];

console.log(summarizeWorkOrders(wos));