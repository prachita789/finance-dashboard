function SummaryCards({ summary }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <p>Balance</p>
        <h3>₹{summary.balance}</h3>
      </div>

      <div style={{ ...styles.card, color: "green" }}>
        <p>Income</p>
        <h3>₹{summary.income}</h3>
      </div>

      <div style={{ ...styles.card, color: "red" }}>
        <p>Expense</p>
        <h3>₹{summary.expense}</h3>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "16px",
    padding: "20px",
  },
  card: {
    flex: 1,
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
};

export default SummaryCards;