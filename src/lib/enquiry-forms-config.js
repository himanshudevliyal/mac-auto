// Mack EV CRM lead forms (app.bwtask.in, org Mack EV).
// Field key sent to CRM = `${prefix}_${field}`.
// `customerFields: true` => form has Name / Contact / City / State / Pin Code
// custom fields in CRM (in addition to the standard lead fields).

export const ORGANIZATION_ID = "c71a5547-4015-419a-b9ee-65c841878b45";

export const ENQUIRY_FORMS = [
  {
    slug: "e-scooter-dealership",
    title: "E-Scooter Dealership",
    description:
      "Open an electric scooter dealership with MACK EV in your city.",
    icon: "store",
    formId: 40,
    pipelineId: 32,
    stageId: 252,
    prefix: "custom_mack_ev_e_scooter_dealership_enquiry",
    customerFields: true,
    sectionTitle: "Dealership Qualification",
    questions: [
      { key: "product", label: "Product", placeholder: "Which product are you interested in?" },
      { key: "quantity", label: "Quantity", placeholder: "e.g. 10" },
      { key: "past_evauto_industry_experience", label: "Past EV/Auto Industry Experience?", placeholder: "e.g. 3 years in two-wheeler sales" },
      { key: "size_of_showroom", label: "Size of Showroom?", placeholder: "e.g. 800 sq ft" },
      { key: "investment_capacity_or_plan", label: "Investment Capacity or Plan", placeholder: "e.g. 10–15 Lakh" },
    ],
  },
  {
    slug: "dealership-white-label",
    title: "E-Rickshaw Dealership / White Label",
    description:
      "For serious partners: become an Electric Three Wheeler dealer or white-label our vehicles.",
    icon: "handshake",
    formId: 37,
    pipelineId: 25,
    stageId: 201,
    prefix: "custom_mack_ev_dealership_white_label_enquiry_higher_intent_leads",
    customerFields: false,
    sectionTitle: "Business Details",
    questions: [
      { key: "are_you_interested_in_a_dealership_or_white_labelling", label: "Are you interested in a Dealership or White Labelling?", type: "choice", options: ["Dealership", "White Labelling", "Both"] },
      { key: "type_of_business", label: "Type of business?", placeholder: "e.g. Automobile showroom, Trading" },
      { key: "do_you_currently_deal_in_automobiles_or_electric_vehicles", label: "Do you currently deal in automobiles or electric vehicles?", type: "choice", options: ["Yes", "No"] },
      { key: "years_of_business_experience", label: "Years of business experience?", placeholder: "e.g. 5" },
      { key: "do_you_have_a_showroom_shop_commercial_space", label: "Do you have a showroom / shop / commercial space?", type: "choice", options: ["Yes", "No"] },
      { key: "approximate_investment_capacity", label: "Approximate investment capacity", placeholder: "e.g. 20–25 Lakh" },
      { key: "any_additional_information_about_your_proposal", label: "Any additional information about your proposal?", type: "textarea", placeholder: "Tell us more about your plan" },
    ],
  },
  {
    slug: "e-scooter-white-label",
    title: "E-Scooter White Labeling",
    description:
      "Launch electric scooters under your own brand with MACK EV manufacturing.",
    icon: "tag",
    formId: 38,
    pipelineId: 41,
    stageId: 309,
    prefix: "custom_mack_ev_e_scooter_white_label_enquiry",
    customerFields: true,
    sectionTitle: "Business Enquiry",
    questions: [
      { key: "are_you_interested_in_a_dealership_or_white_labelling", label: "Are you interested in a Dealership or White Labelling?", type: "choice", options: ["Dealership", "White Labelling", "Both"], required: true },
      { key: "product", label: "Product", placeholder: "Which product are you interested in?" },
      { key: "quantity", label: "Quantity", placeholder: "e.g. 50" },
      { key: "type_of_business", label: "Type of business?", placeholder: "e.g. Distributor, Retail chain" },
      { key: "do_you_have_a_showroom_shop_commercial_space", label: "Do you have a showroom / shop / commercial space?", type: "choice", options: ["Yes", "No"] },
      { key: "approximate_investment_capacity", label: "Approximate investment capacity", placeholder: "e.g. 50 Lakh" },
    ],
  },
  {
    slug: "e-loader",
    title: "E-Loader Enquiry",
    description:
      "Electric loaders for goods transport, delivery and commercial use.",
    icon: "truck",
    formId: 39,
    pipelineId: 40,
    stageId: 305,
    prefix: "custom_mack_ev_e_loader_enquiry",
    customerFields: true,
    sectionTitle: "Vehicle Requirements",
    questions: [
      { key: "product", label: "Product", placeholder: "Which loader model?" },
      { key: "quantity", label: "Quantity", placeholder: "e.g. 2" },
      { key: "loader_vehicles_lead", label: "Loader Vehicles Lead", placeholder: "Your requirement" },
      { key: "आप_किस_उपयोग_के_लिए_ev_loader_चाहते_हैं", label: "आप किस उपयोग के लिए EV Loader चाहते हैं?", placeholder: "e.g. सामान डिलीवरी, खुद का बिज़नेस" },
    ],
  },
  {
    slug: "government-tender",
    title: "Government Tender",
    description:
      "Tenders and bulk requirements from government departments and municipal bodies.",
    icon: "landmark",
    formId: 41,
    pipelineId: 35,
    stageId: 274,
    prefix: "custom_mack_ev_government_tender_enquiry",
    customerFields: true,
    sectionTitle: "Tender Requirements",
    questions: [
      { key: "requirement", label: "Requirement", type: "textarea", placeholder: "Tender / requirement details" },
      { key: "product", label: "Product", placeholder: "e.g. Garbage Loader" },
      { key: "quantity", label: "Quantity", placeholder: "e.g. 100" },
    ],
    // Hidden multi_select field: always sent as Website
    hidden: { source: ["Website"] },
  },
  {
    slug: "general-enquiry",
    title: "General / Product Enquiry",
    description:
      "E-Scooter, Golf Cart, Garbage Loader, E-Tricycle or any other requirement.",
    icon: "message",
    formId: 42,
    pipelineId: 36,
    stageId: 278,
    prefix: "custom_mack_ev_whatsapp_enquiry",
    customerFields: true,
    sectionTitle: "Customer Enquiry",
    questions: [
      {
        key: "customer-requirement",
        label: "Customer Requirement",
        type: "multi",
        options: [
          "E-Scooter Dealership",
          "Electric Three Wheeler Dealership",
          "Garbage Loader",
          "E-Loader Retail",
          "Golf Cart",
          "E-Tricycle for Handicapped",
          "E-Scooter Bulk",
        ],
      },
      { key: "product", label: "Product", placeholder: "Which product are you interested in?" },
      { key: "quantity", label: "Quantity", placeholder: "e.g. 1" },
      { key: "what_is_your_current_occupation_or_business_activity", label: "What is your current occupation or business activity?", placeholder: "e.g. Business owner, Fleet operator" },
    ],
  },
];
