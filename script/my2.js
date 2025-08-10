if (confirm("Почати тестування?")) {
  let initialInvestment = parseFloat(prompt("вклав інвестор", ""));
  let yearsFirstPeriod = 20;
  let rateFirstPeriod = 0.2;

  let yearsSecondPeriod = 17;
  let rateSecondPeriod = 0.27;

  for (let i = 0; i < yearsFirstPeriod; i++) {
    initialInvestment *= 1 + rateFirstPeriod;
  }

  for (let i = 0; i < yearsSecondPeriod; i++) {
    initialInvestment *= 1 + rateSecondPeriod;
  }

  document.write(`Кінцева сума :  ${initialInvestment.toFixed(2)} тис. грн`);
}
