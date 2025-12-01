import { create } from "zustand";

const sampleStorages = [
  { id: 1, name: "مغازه", type: "Personal" },
  { id: 2, name: "storage 2", type: "Bussines" },
  { id: 3, name: "storage 3", type: "Bussines" },
];
const sampleTransactions = [
  {
    id: 1,
    name: "Apple",
    category: "Fruit",
    qty: 5,
    unit: "kilogram",
    unitPrice: 20,
    totalPrice: 5 * -20,
    date: 1764245170675,
  },
  {
    id: 2,
    name: "موز",
    category: "Fruit",
    qty: 3,
    unit: "kilogram",
    unitPrice: 30,
    totalPrice: 3 * -30,
    date: 1764245170675,
  },
  {
    id: 3,
    name: "Apple",
    category: "Fruit",
    qty: 7,
    unit: "kilogram",
    unitPrice: 20,
    totalPrice: 7 * -20,
    date: 1764245170675,
  },
  {
    id: 4,
    name: "Pen",
    category: "Other",
    qty: 2,
    unit: null,
    unitPrice: 10,
    totalPrice: 2 * -10,
    date: 1764245170675,
  },
  {
    id: 5,
    name: "Rice",
    category: "Food",
    qty: 10,
    unit: "kilogram",
    unitPrice: 20,
    totalPrice: 10 * 20,
    date: 1764245170675,
  },
  {
    id: 6,
    name: "Salary",
    category: "Salary",
    qty: 100,
    unit: "toman",
    unitPrice: 1,
    totalPrice: 100 * 1,
    date: 1764245170675,
  },
  {
    id: 8,
    name: "Potato",
    category: "Fruit",
    qty: 10,
    unit: "kilo",
    unitPrice: 30,
    totalPrice: 10 * -30,
    date: 1764245170675,
  },
];

export const useStorage = create((set, get) => ({
  Storages: [],
  currentStorage: {},
  currentTransactions: [],
  currentCategories: [],
  currentTransactionTotal: 0,
  currentTransactionTotalByCategory: 0,
  //set current storage and get its Transactions
  updateCurrentStorage: async (db, storageId) => {
    const result = await db.getAllAsync(
      "SELECT * FROM transactions WHERE storage_id = ?",
      storageId
    );
    //get Categories
    const categories = await db.getAllAsync(
      "SELECT DISTINCT category FROM transactions WHERE storage_id = ?",
      storageId
    );
    if (result.length > 0) {
      set(() => ({
        currentTransactions: [...result],
        currentCategories: [...categories],
      }));
    } else {
      set(() => ({ currentTransactions: [], currentCategories: [] }));
    }
    set({
      currentStorage: get().Storages.find((s) => s.id === parseInt(storageId)),
    });
    get().setTransactionsTotal();
  },
  //Add New Storage
  addStorage: async (db, newStorage) => {
    const res = await db.runAsync(
      "INSERT INTO storage (name, type) VALUES (? ,? )",
      [newStorage.name, newStorage.type]
    );
    //console.log(res.lastInsertRowId);
    set(() => ({
      Storages: [
        ...get().Storages,
        {
          id: res.lastInsertRowId,
          name: newStorage.name,
          type: newStorage.type,
        },
      ],
    }));
  },
  //Delete Storage
  removeStorage: async (db, storageId) => {
    await db.runAsync("DELETE FROM storage WHERE id=(?)", [storageId]);
    const filtredStorage = get().Storages.filter((s) => s.id !== storageId);
    set(() => ({ Storages: filtredStorage }));
  },
  //Update Storag name or type
  updateStorage: async (db, storageId, newName, newType) => {
    await db.runAsync("UPDATE storage SET name=(?) , type=(?) WHERE id=(?)", [
      newName,
      newType,
      storageId,
    ]);
    const updatedStorage = get().Storages.map((s) =>
      s.id === parseInt(storageId) ? { ...s, name: newName, type: newType } : s
    );
    set(() => ({ Storages: updatedStorage }));
  },
  removeTransaction: async (db, transactionId) => {
    await db.runAsync("DELETE FROM transactions WHERE id=(?)", [transactionId]);
    const filtredTransaction = get().currentTransactions.filter(
      (t) => t.id !== transactionId
    );
    set(() => ({ currentTransactions: filtredTransaction }));
    get().setTransactionsTotal();
    //Update categories
    const categories = await db.getAllAsync(
      "SELECT DISTINCT category FROM transactions WHERE storage_id = ?",
      get().currentStorage.id
    );

    set(() => ({
      currentCategories: [...categories],
    }));
  },
  //Get Sum of All transactions (No DB)
  setTransactionsTotal: () => {
    const total = get().currentTransactions.reduce(
      (accumulator, currentValue) => accumulator + currentValue.totalPrice,
      0
    );
    set({ currentTransactionTotal: total });
  },
  setTransactionsTotalByCategory: (category) => {
    const total = get().currentTransactions.reduce(
      (accumulator, currentValue) =>
        currentValue.category === category
          ? accumulator + currentValue.totalPrice
          : accumulator,
      0
    );
    set({ currentTransactionTotalByCategory: total });
  },
  //Add new Transaction
  addTransaction: async (db, newTransaction) => {
    const res = await db.runAsync(
      "INSERT INTO transactions (name, category,qty,unit,totalPrice,date,storage_id) VALUES (? ,?,?,?,?,?,? )",
      [
        newTransaction.name,
        newTransaction.category,
        newTransaction.qty,
        newTransaction.unit,
        newTransaction.totalPrice,
        newTransaction.date,
        get().currentStorage.id,
      ]
    );
    set(() => ({
      currentTransactions: [
        ...get().currentTransactions,
        { ...newTransaction, id: res.lastInsertRowId },
      ],
    }));
    get().setTransactionsTotal();
    //Update categories
    const categories = await db.getAllAsync(
      "SELECT DISTINCT category FROM transactions WHERE storage_id = ?",
      get().currentStorage.id
    );

    set(() => ({
      currentCategories: [...categories],
    }));
  },
  // DATABASE Init and set Storages
  databaseInit: async (db) => {
    await db.execAsync(`CREATE TABLE IF NOT EXISTS storage(
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         name TEXT NOT NULL,
         type TEXT NOT NULL);

         CREATE TABLE IF NOT EXISTS transactions(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            qty INTEGER,
            unit TEXT ,
            totalPrice INTEGER NOT NULL,
            date TEXT NOT NULL,
            storage_id INTEGER NOT NULL,
            FOREIGN KEY (storage_id) REFERENCES storage(storage_id)
 );
`);

    const result = await db.getAllAsync("SELECT * FROM storage");
    if (result.length > 0) {
      set(() => ({ Storages: [...result] }));
    }
  },
}));

//Todo:
//  Delete  transactions of the deleted Storage
