const getFinancialAdvice = async (totalBudget, totalIncome, totalSpend) => {
  try {
    const response = await fetch("/api/financial-advice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ totalBudget, totalIncome, totalSpend }),
    });

    if (!response.ok) {
      throw new Error("Financial advice service returned an error.");
    }

    const data = await response.json();
    return data.advice || "Financial advice is temporarily unavailable.";
  } catch (error) {
    console.error("Unable to fetch financial advice:", error);
    return "Financial advice is temporarily unavailable.";
  }
};

export default getFinancialAdvice;
