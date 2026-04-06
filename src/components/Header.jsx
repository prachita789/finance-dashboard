function Header({ role, setRole }) {
  return (
    <div style={styles.header}>
      <h2>FinTrack</h2>

      <div style={styles.right}>
        <span>April 2026</span>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    borderBottom: "1px solid #ddd",
  },
  right: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },
};

export default Header;