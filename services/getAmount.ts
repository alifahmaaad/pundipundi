type Item = {
  id: string;
  title: string;
  category_id: string;
  transactionType: string;
  amount: string;
};

export const getTotalAmount = (expense: Item[]) =>
  expense.reduce(
    (sum, item) => {
      if (item.transactionType === "outcome") {
        return { ...sum, outcome: sum.outcome + (Number(item.amount) || 0) };
      } else if (item.transactionType === "income") {
        return { ...sum, income: sum.income + (Number(item.amount) || 0) };
      }
      return sum;
    },
    {
      income: 0,
      outcome: 0,
    }
  );
