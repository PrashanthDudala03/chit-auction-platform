const walletService = {
  getBalance: async () => {
    return { balance: 50000 }
  },

  getTransactions: async () => {
    return []
  },

  addMoney: async (amount) => {
    return { success: true, amount }
  }
}

export default walletService
