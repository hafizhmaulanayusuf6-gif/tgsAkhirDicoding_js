// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}


// TODO: buatlah variabel yang menampung data orders
let orders = [];

// TODO: selesaikan fungsi addOrder
function addOrder(customerName, items) {
  // buat object pesanan baru
  const newOrder = {
    id: generateUniqueId(),  // buat id unik otomatis
    customerName: customerName, // nama pelanggan
    items: items,               // daftar item yang dipesan
    totalPrice: items.reduce((total, item) => total + item.price, 0), // jumlah semua harga
    status: 'Menunggu'          // status awal selalu Menunggu
  };

  // simpan ke array orders
  orders.push(newOrder);
}

// TODO: selesaikan fungsi updateOrderStatus
function updateOrderStatus(orderId, status) {
  // cari pesanan berdasarkan id
  const order = orders.find(order => order.id === orderId);
  
  // ubah statusnya
  order.status = status;
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
function calculateTotalRevenue() {
  // filter hanya yang Selesai, lalu jumlahkan totalPrice
  return orders
    .filter(order => order.status === 'Selesai')
    .reduce((total, order) => total + order.totalPrice, 0);
}

// TODO: selesaikan fungsi deleteOrder
function deleteOrder(id) {
  orders = orders.filter(order => order.id !== id);
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };
