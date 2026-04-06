function Transactions({ transactions, setFilterType, setSearchTerm }) {
  return (
    <div style={styles.container}>
      <h3>Transactions</h3>

      {/* Controls */}
      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />

        <div style={styles.buttons}>
          <button onClick={() => setFilterType("all")}>All</button>
          <button onClick={() => setFilterType("income")}>Income</button>
          <button onClick={() => setFilterType("expense")}>Expense</button>
        </div>
      </div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Type</th>
            <th style={{ textAlign: "right" }}>Amount</th>
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="5" style={styles.empty}>
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.description}</td>
                <td>{t.category}</td>
                <td>
                  <span
                    style={{
                      color: t.type === "income" ? "green" : "red",
                    }}
                  >
                    {t.type}
                  </span>
                </td>
                <td
                  style={{
                    textAlign: "right",
                    color: t.type === "income" ? "green" : "red",
                  }}
                >
                  {t.type === "income" ? "+₹" : "-₹"}
                  {t.amount}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },
  controls: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
  },
  input: {
    padding: "6px",
    width: "200px",
  },
  buttons: {
    display: "flex",
    gap: "8px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  empty: {
    textAlign: "center",
    padding: "20px",
    color: "#888",
  },
};

export default Transactions;