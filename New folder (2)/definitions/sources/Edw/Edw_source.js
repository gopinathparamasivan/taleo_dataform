[
'Hyperion-ClientsByBusinessSegment',
'Employee-PersonAssignment',
'Location-GLLocationExpanded',
'Finance-DepartmentHierarchy'
]
  .forEach(source => declare({
      schema: "Edw",
      name: source
    })
  );