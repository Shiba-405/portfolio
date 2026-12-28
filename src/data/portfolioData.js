export const PROFILE = {
  name: 'Shiba Shankar Mohapatra',
  role: 'Senior QA Automation Engineer | SDET',
  headline: 'Engineering Quality Through Automation and AI',
  tagline:
    'Senior QA Automation Engineer specializing in Java-based automation, web and mobile testing, API validation, and AI-driven quality engineering.',
  location: 'Jaipur, India',
  email: 'shibasm54@gmail.com',
  phone: '+91-7008355172',
  github: 'https://github.com/Shiba-405',
  linkedin: 'https://www.linkedin.com/in/shiba54/',
  resumeUrl: './Shiba_Shankar_Mohapatra_Resume.pdf',
  certification: 'SeU Certified Selenium Engineer with Java',
  education: 'B. Tech, Mechanical Engineering — Biju Patnaik University of Technology (2016)',
  heroHighlights: [
    'Selenium & Playwright',
    'Java & API Automation',
    'Appium Mobile QA',
    'AI & Computer Vision QA',
  ],
}

export const ACHIEVEMENTS = [
  {
    metric: '5+ Years',
    label: 'QA Engineering Experience',
    detail: 'Manual, functional, regression, UI, API, and mobile quality engineering.',
  },
  {
    metric: '4+ Years',
    label: 'Automation Architecture',
    detail: 'Scalable POM, Hybrid, and BDD frameworks in Java, Selenium, Playwright & Appium.',
  },
  {
    metric: '40%',
    label: 'Lower Maintenance Effort',
    detail: 'Achieved via modular POM architecture, parallel execution, and CI/CD dashboards.',
  },
  {
    metric: '45%',
    label: 'Less Manual Regression',
    detail: 'Delivered on Connected Care healthcare platform using Playwright + Java.',
  },
]

export const SKILL_CATEGORIES = [
  {
    title: 'Automation',
    skills: [
      'Selenium WebDriver',
      'Playwright',
      'Appium',
      'TestNG',
      'Cucumber',
      'BDD',
      'Page Object Model',
    ],
  },
  {
    title: 'Programming',
    skills: ['Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'API Testing',
    skills: ['REST Assured', 'Postman', 'API Automation', 'JSON Schema Validation'],
  },
  {
    title: 'Framework & Architecture',
    skills: [
      'Hybrid Framework',
      'Data-Driven Framework',
      'Keyword-Driven Framework',
      'ThreadLocal',
      'Parallel Execution',
      'Maven',
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: ['Jenkins', 'Azure DevOps', 'GitHub', 'Git', 'Jira', 'Allure Reports'],
  },
  {
    title: 'AI & Advanced Testing',
    skills: [
      'AI-assisted Test Generation',
      'Prompt Engineering',
      'AI-driven Test Automation',
      'Computer Vision Testing',
      'Face Recognition Testing',
      'ANPR Testing',
      'Model Accuracy Benchmarking',
    ],
  },
]

export const PROJECTS = [
  {
    id: 'omniscientia',
    flagship: true,
    title: 'OmniScientia – AI-Powered Computer Vision Platform',
    domain: 'Computer Vision / AI',
    summary:
      'End-to-end manual testing, automation, and AI model validation for an AI-powered Computer Vision analytics platform.',
    stack: ['Selenium', 'TestNG', 'REST Assured', 'Postman', 'AI Model Validation'],
    modulesTested: [
      'Face Recognition',
      'ANPR',
      'Intrusion Detection',
      'Crowd Management',
      'Vehicle Detection',
      'Heatmaps and Analytics',
    ],
    validationMethods: [
      'Comparing model outputs against manually verified reference data.',
      'Validating results against annotated datasets and ground-truth labels.',
      'Comparing AI outputs against actual video footage and expected behavior.',
    ],
    caseStudy: {
      overview:
        'Quality validation of an AI-powered Computer Vision platform processing real-time and recorded video feeds across security, traffic, and crowd analytics.',
      testingApproach: [
        'Manual Testing: Exploratory and scenario validation across varied camera feeds.',
        'Automation Testing: UI and API regression suites using Selenium, TestNG, REST Assured, and Postman.',
        'AI Model Validation: Benchmarking detection outputs against ground truth and video footage.',
      ],
      challenges: [
        'Lighting variations (low-light, glare, and night-time feeds)',
        'Camera angles and object distance',
        'False-positive and missed detections',
        'Difficult ANPR scenarios (skewed, partial, or blurred plates)',
        'Overlapping objects in crowded scenes',
      ],
    },
  },
  {
    id: 'connected-care',
    title: 'Connected Care – Playwright Automation',
    domain: 'Healthcare',
    summary:
      'Scalable Playwright + Java automation framework for a healthcare platform covering appointment scheduling, patient-doctor communication, and medical records.',
    stack: ['Playwright', 'Java', 'CI/CD', 'AI Log Analysis'],
    caseStudy: {
      overview:
        'Cross-browser UI workflow automation and regression suite for the Connected Care healthcare platform.',
      businessProblem:
        'Frequent releases across critical patient-doctor workflows required heavy manual regression testing.',
      responsibilities: [
        'Architected Playwright + Java automation framework with reusable page components.',
        'Automated appointment scheduling, patient-doctor communication, and medical records validation.',
        'Integrated suite into CI/CD pipelines for continuous cross-browser verification.',
      ],
      strategy:
        'Built modular, parallel-ready Playwright tests with auto-waiting and isolated test data.',
      challenges:
        'Flaky tests caused by dynamic healthcare UI states and asynchronous API responses.',
      solutions:
        'Implemented deterministic wait strategies and AI-assisted log analysis to rapidly isolate and stabilize flaky tests.',
      impact: 'Reduced manual regression effort by 45% with full cross-browser coverage.',
    },
  },
  {
    id: 'mobile-automation',
    title: 'CU Club – Community-First Social Platform',
    domain: 'Social / Mobile',
    summary:
      'Java + Appium mobile automation framework validating critical Android user journeys for a bilingual (English/Hindi) community platform.',
    stack: ['Java', 'Appium', 'AndroidDriver', 'TestNG', 'Maven'],
    caseStudy: {
      overview:
        'Reusable mobile automation framework built with Appium and AndroidDriver for end-to-end Android testing.',
      businessProblem:
        'Manual testing of 300+ clubs across 19 community categories on Android devices was slow and error-prone.',
      responsibilities: [
        'Developed mobile automation scripts for login, profile management, club discovery, posts, comments, notifications, and messaging.',
        'Designed mobile locator strategies, touch gestures, and device management utilities.',
      ],
      strategy:
        'Page Object Model tailored for mobile with TestNG parallel execution and Maven build profiles.',
      challenges:
        'Handling dynamic feeds, bilingual (English/Hindi) content, and gesture-based interactions reliably.',
      solutions:
        'Created reusable mobile gesture helpers and resilient accessibility/resource-id locator strategies.',
      impact: 'Delivered consistent automated coverage for core mobile user journeys.',
    },
  },
  {
    id: 'insurance-app',
    title: 'Insurance App',
    domain: 'Insurance',
    summary:
      'Selenium + Cucumber BDD automation framework for insurance policy and claims workflows, increasing regression coverage by 50%.',
    stack: ['Java', 'Selenium', 'Cucumber BDD', 'TestNG'],
    caseStudy: {
      overview:
        'BDD test automation framework for end-to-end insurance policy and claims workflows.',
      businessProblem:
        'Complex multi-step insurance workflows required readable, maintainable regression coverage.',
      responsibilities: [
        'Built Cucumber BDD feature files, step definitions, and reusable Selenium Page Objects.',
        'Automated policy issuance, endorsements, and claims validation journeys.',
      ],
      strategy:
        'Behavior-Driven Development (BDD) with Gherkin scenarios for clear business-readable test coverage.',
      challenges:
        'Keeping step definitions modular and avoiding duplication across similar policy flows.',
      solutions:
        'Designed shared POM components and parameterized Cucumber scenario outlines.',
      impact: 'Increased regression coverage by 50% across insurance workflows.',
    },
  },
  {
    id: 'crm-insider',
    title: 'CRM Insider',
    domain: 'CRM / Enterprise',
    summary:
      'Java + REST Assured API & UI automation framework across customer, stock, and sales modules with reusable request specifications and schema validation.',
    stack: ['Java', 'REST Assured', 'TestNG', 'Maven', 'JSON'],
    caseStudy: {
      overview:
        'Modular API test automation framework supporting positive, negative, and contract validation.',
      businessProblem:
        'UI-only testing missed backend contract regressions and slowed down root-cause analysis.',
      responsibilities: [
        'Built reusable RequestSpecification/ResponseSpecification builders and authentication handlers.',
        'Implemented JSON schema validation, positive/negative boundary testing, and parallel execution.',
      ],
      strategy:
        'Shift-left API validation integrated with TestNG and Maven for fast CI feedback.',
      challenges:
        'Managing token lifecycles, dynamic payloads, and boundary test data across multiple endpoints.',
      solutions:
        'Centralized auth token management and prompt-driven boundary/negative test-data synthesis.',
      impact: 'Boosted API and UI validation coverage by 30%.',
    },
  },
  {
    id: 'ai-qa-automation',
    title: 'Perfectus Studio – AI-Assisted QA Automation Platform',
    domain: 'QA Automation / AI',
    summary:
      'AI-assisted QA automation workflows for requirement-to-test-case generation, natural-language-to-BDD conversion, locator generation, and log analysis.',
    stack: ['Generative AI', 'Prompt Engineering', 'Playwright', 'Selenium'],
    caseStudy: {
      overview:
        'Practical integration of Generative AI and prompt engineering into the daily QA engineering lifecycle.',
      businessProblem:
        'Writing repetitive boilerplate scripts, maintaining brittle locators, and triaging large regression logs consumed significant engineering time.',
      responsibilities: [
        'Designed custom QA prompts for Selenium locator generation, API scenario design, and test-data synthesis.',
        'Built AI-assisted debugging workflows for log analysis and failure pattern recognition.',
      ],
      strategy:
        'Human-in-the-loop AI augmentation: engineers review, refine, and own all generated test code.',
      challenges:
        'Ensuring AI-generated locators and test cases remain deterministic, maintainable, and aligned with framework standards.',
      solutions:
        'Standardized prompt templates for boundary/equivalence/negative scenarios and enforced code review standards.',
      impact: 'Reduced root-cause identification time by 35% and accelerated sprint delivery velocity.',
    },
  },
]

export const ARCHITECTURES = [
  {
    id: 'selenium',
    name: 'Selenium + Java + TestNG + Maven',
    description:
      'ThreadLocal WebDriver management, Page Object Model, Hybrid/BDD support, and parallel execution.',
    layers: [
      { title: 'Test Scripts', detail: 'TestNG / Cucumber BDD' },
      { title: 'Page Objects', detail: 'POM & Reusable Components' },
      { title: 'Utilities', detail: 'ThreadLocal Driver, Waits, Config' },
      { title: 'Test Data', detail: 'JSON / Excel / Prompt-Synthesized' },
      { title: 'Execution Engine', detail: 'Maven + TestNG Parallel' },
      { title: 'Reporting', detail: 'Allure / Extent Reports' },
      { title: 'CI/CD', detail: 'Jenkins / Azure DevOps' },
    ],
  },
  {
    id: 'playwright',
    name: 'Playwright Framework',
    description:
      'Fast cross-browser automation with auto-waiting, isolated browser contexts, and trace-based debugging.',
    layers: [
      { title: 'Test Scripts', detail: 'Playwright + Java' },
      { title: 'Page Objects', detail: 'Modular UI Workflows' },
      { title: 'Utilities', detail: 'Context Manager & Auth Helpers' },
      { title: 'Test Data', detail: 'Dynamic Fixtures & API Seeding' },
      { title: 'Execution Engine', detail: 'Cross-Browser Parallel Workers' },
      { title: 'Reporting', detail: 'Trace Viewer & HTML Reports' },
      { title: 'CI/CD', detail: 'GitHub Actions / Jenkins' },
    ],
  },
  {
    id: 'appium',
    name: 'Appium Mobile Framework',
    description:
      'AndroidDriver automation with reusable touch gestures, device capabilities, and parallel device execution.',
    layers: [
      { title: 'Test Scripts', detail: 'TestNG Mobile Journeys' },
      { title: 'Page Objects', detail: 'Mobile Screens & Gestures' },
      { title: 'Utilities', detail: 'AndroidDriver & Device Config' },
      { title: 'Test Data', detail: 'Bilingual & User Personas' },
      { title: 'Execution Engine', detail: 'Maven + Appium Server' },
      { title: 'Reporting', detail: 'Screenshots & Allure Logs' },
      { title: 'CI/CD', detail: 'Nightly Device Runs' },
    ],
  },
  {
    id: 'restassured',
    name: 'REST Assured API Framework',
    description:
      'Contract-first API automation with reusable request specs, auth handling, and JSON schema validation.',
    layers: [
      { title: 'Test Scripts', detail: 'Positive, Negative & Edge Cases' },
      { title: 'Reusable Specs', detail: 'Request/Response Builders' },
      { title: 'Utilities', detail: 'Auth Tokens & Schema Validators' },
      { title: 'Test Data', detail: 'POJOs & Boundary Payloads' },
      { title: 'Execution Engine', detail: 'TestNG Parallel API Suite' },
      { title: 'Reporting', detail: 'Request/Response Allure Logs' },
      { title: 'CI/CD', detail: 'Jenkins / Azure DevOps Gate' },
    ],
  },
]

export const AI_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Requirement Analysis & Test-Case Generation',
    description: 'Translate user stories and acceptance criteria into structured functional and negative test scenarios.',
  },
  {
    step: '02',
    title: 'Natural-Language-to-BDD Conversion',
    description: 'Convert plain-English requirements into Gherkin feature files and step-definition skeletons.',
  },
  {
    step: '03',
    title: 'AI-Assisted Locator Generation',
    description: 'Optimize XPath and CSS selectors to reduce brittleness and flaky UI test execution.',
  },
  {
    step: '04',
    title: 'Test-Data Generation',
    description: 'Synthesize realistic, structured payloads for UI forms and REST API requests.',
  },
  {
    step: '05',
    title: 'Boundary & Edge-Case Identification',
    description: 'Uncover equivalence partitions, null/empty states, and high-risk negative scenarios early.',
  },
  {
    step: '06',
    title: 'AI Model Evaluation',
    description: 'Benchmark model outputs against expected ground truth with false-positive/negative tracking.',
  },
  {
    step: '07',
    title: 'Computer Vision Model Testing',
    description: 'Validate Face Recognition, ANPR, Intrusion, and PPE models across lighting and distance variations.',
  },
  {
    step: '08',
    title: 'Intelligent Regression Testing',
    description: 'Accelerate log analysis, failure pattern recognition, and root-cause triage across CI/CD runs.',
  },
  {
    step: '09',
    title: 'AI-Assisted Bug Description',
    description: 'Refine defect reports with clear reproduction steps, expected vs. actual behavior, and log context.',
  },
]

export const EXPERIENCE = [
  {
    role: 'Senior QA Automation Engineer',
    company: 'CodeElan Technologies Pvt. Ltd.',
    period: 'Oct 2024 – Present',
    highlights: [
      'Designed and enhanced scalable, modular automation frameworks using Selenium WebDriver, Playwright (Java), Page Object Model (POM), TestNG and reusable components.',
      'Implemented parallel test execution and integrated automation suites with Jenkins CI/CD pipelines to improve regression efficiency and execution reliability.',
      'Developed and maintained UI and API automation suites using Java, REST Assured and Postman, covering functional, negative, boundary and end-to-end scenarios.',
      'Performed mobile application automation using Appium, including Android UI validation, locator strategies, gestures and device-specific test scenarios.',
      'Led quality validation for OmniScientia, an AI-powered Computer Vision platform, testing Face Recognition, ANPR, Intrusion Detection, Crowd Management, Vehicle Detection, and Heatmaps & Analytics.',
      'Validated Computer Vision model outputs against manually verified reference data, annotated datasets and actual video footage, investigating false positives, missed detections and environmental variations.',
      'Applied AI-assisted QA workflows for test-case generation, BDD scenario creation, locator suggestions, test-data preparation and debugging, while independently validating generated outputs.',
      'Collaborated with developers and cross-functional teams on defect analysis, root-cause investigation, regression testing and release quality; supported junior QA engineers through technical guidance.',
    ],
  },
  {
    role: 'Automation Testing Engineer',
    company: 'ACME Minds',
    period: 'Apr 2024 – Oct 2024',
    highlights: [
      'Developed and maintained Selenium-Cucumber automation frameworks across multiple enterprise applications, reducing repetitive manual testing by 50%.',
      'Managed full defect lifecycle in Jira, improving resolution turnaround by 20%; applied AI tooling to supplement exploratory testing.',
      'Collaborated with development teams to stabilize automation suites and strengthen pre-release quality.',
    ],
  },
  {
    role: 'Senior Test Engineer',
    company: 'Test Yantra Software Solutions',
    period: 'Jul 2023 – Mar 2024',
    highlights: [
      'Designed and implemented scalable automation frameworks, reducing execution time by 25%; contributed to Azure DevOps CI/CD setup enabling nightly automation runs.',
      'Introduced prompt-driven test-data generation for boundary and negative scenarios, increasing high-risk edge-case coverage by ~30%.',
      'Authored test cases, automation scripts, and defect documentation; participated in code reviews and framework optimization.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Bectron Technology',
    period: 'Feb 2021 – Jun 2023',
    highlights: [
      'Automated UI and functional workflows with Selenium, reducing regression cycle time by 35% across multiple application modules.',
      'Reviewed and optimized test cases to improve functional and regression coverage; collaborated with developers to resolve defects pre-release.',
      'Managed source code versioning using Git and participated in Agile Scrum ceremonies.',
    ],
  },
]
