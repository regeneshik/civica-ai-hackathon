const formatEuro = (value) =>
  new Intl.NumberFormat("en-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(value);

function readNumber(id) {
  const input = document.getElementById(id);
  return input ? Number(input.value) : 0;
}

function updateCalculator() {
  const people = readNumber("people");
  const hours = readNumber("hours");
  const cost = readNumber("cost");
  const duplicateRate = readNumber("duplicateRate");
  const aiDecisions = readNumber("aiDecisions");

  const monthlyCleanupCost = people * hours * cost * 4.3;
  const reworkCost = monthlyCleanupCost * (duplicateRate / 100) * 1.6;
  const aiRiskCost = aiDecisions * (duplicateRate / 100) * 18;
  const monthlyCost = monthlyCleanupCost + reworkCost + aiRiskCost;
  const annualCost = monthlyCost * 12;

  const readiness =
    duplicateRate > 28 ? "Blocked" : duplicateRate > 16 ? "Fragile" : "Usable with controls";

  const values = {
    peopleValue: people,
    hoursValue: hours,
    costValue: formatEuro(cost),
    duplicateRateValue: `${duplicateRate}%`,
    aiDecisionsValue: aiDecisions.toLocaleString("en-DE"),
    monthlyCost: formatEuro(monthlyCost),
    annualCost: formatEuro(annualCost),
    readiness
  };

  for (const [id, value] of Object.entries(values)) {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  }
}

document.querySelectorAll("input[type='range']").forEach((input) => {
  input.addEventListener("input", updateCalculator);
});

updateCalculator();
