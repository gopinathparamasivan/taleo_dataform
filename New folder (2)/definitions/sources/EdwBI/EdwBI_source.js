  [
'HC-SupervisorHierarchyHistory',
'HC-PersonSensitiveUnnest',
'Operations-vPortfolioOwnership',
'Operations-AccountOwnershipDetails',
'Employee-vFunctionHierarchy'
]
  .forEach(source => declare({
      schema: "EdwBI",
      name: source
    })
  );
