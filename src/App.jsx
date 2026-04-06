import { useState } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import transactions from "./data/transactions";
import Transactions from "./components/Transactions";
import { calculateSummary } from "./utils/calculations";

function App() {
  const [role, setRole] = useState("viewer");

  const summary = calculateSummary(transactions);

  const [filterType, setFilterType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter((t) => {
  const matchesType =
    filterType === "all" || t.type === filterType;

  const matchesSearch =
    t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesType && matchesSearch;
});

  return (
    <div>
      <Header role={role} setRole={setRole} />
      <SummaryCards summary={summary} />
     <Transactions
  transactions={filteredTransactions}
  setFilterType={setFilterType}
  setSearchTerm={setSearchTerm}
/>
    </div>
  );
}

export default App;