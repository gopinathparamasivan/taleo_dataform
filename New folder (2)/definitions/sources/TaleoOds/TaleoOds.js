[
'Taleo-Requisition',
'Taleo-RequisitionHistory',
'Taleo-Location',
'Taleo-Application',
'Taleo-ApplicationState',
'Taleo-CSWStatus',
'Taleo-CSWWorkflow',
'Taleo-CSWStep',
'Taleo-Candidate',
'Taleo-RecruitmentSource',
'Taleo-Offer'

]
  .forEach(source => declare({
      schema: "TaleoOds",
      name: source
    })
  );

  