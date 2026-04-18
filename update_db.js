import fs from 'fs';

const data = JSON.parse(fs.readFileSync('db.json', 'utf-8'));

if (!data.disputes) {
  data.disputes = [
    {
      id: "d1",
      subject: "Delayed Shipment",
      description: "My order #101 hasn't arrived despite being marked as delivered.",
      customerName: "iniyan",
      customerEmail: "iniyan@gmail.com",
      sellerName: "Premium Watches",
      sellerEmail: "sales@premiumwatches.com",
      orderId: "101",
      status: "open",
      priority: "high",
      date: "2026-04-10",
      resolution: null,
      resolvedBy: null,
      resolvedDate: null
    },
    {
      id: "d2",
      subject: "Wrong Item Received",
      description: "I received a formal watch instead of the smart watch I ordered.",
      customerName: "guru",
      customerEmail: "guru@gmail.com",
      sellerName: "Trendy Timepieces",
      sellerEmail: "support@trendytimepieces.com",
      orderId: "102",
      status: "resolved",
      priority: "medium",
      date: "2026-04-11",
      resolution: "Seller agreed to initiate return and send replacement via express shipping.",
      resolvedBy: "Administrator",
      resolvedDate: "2026-04-13"
    }
  ];
}

if (data.users) {
  let pendingAdded = false;
  data.users = data.users.map((u, i) => {
    let status = u.status || 'verified';
    if (i === data.users.length - 1 && !u.status) {
      status = 'pending'; // make the last user pending for demo
      pendingAdded = true;
    }
    return { ...u, status };
  });
  
  if (!pendingAdded) {
      data.users.push({
      id: "new-pending-user",
      name: "New Buyer",
      email: "buyer@new.com",
      password: "password",
      status: "pending"
    });
  }
}

fs.writeFileSync('db.json', JSON.stringify(data, null, 2));
console.log('Database updated completely.');
