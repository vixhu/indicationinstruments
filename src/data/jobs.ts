export interface Job {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience?: string;
  
  // New structured fields
  aboutCompany?: string;
  jobSummary?: string;
  responsibilities?: string[];
  qualifications?: string[];
  preferredSkills?: string[];
  benefits?: string[];

  // Legacy fallback fields
  description?: string;
  requirements?: string[];
}

export const jobsData: Job[] = [
  {
    id: "1",
    slug: "automotive-hardware-design-engineer",
    title: "Automotive Hardware Design Engineer",
    department: "HARDWARE",
    location: "Faridabad, Haryana, India",
    type: "INTERNSHIP",
    experience: "6 Months",
    aboutCompany: "Indication Instruments Limited is a leading automotive electronics manufacturer specializing in Instrument Clusters, Digital Displays, Sensors, Switches, and Vehicle Electronics. Our engineering team develops innovative products for automotive OEMs by combining advanced hardware and embedded technologies.",
    jobSummary: "We are looking for an experienced Automotive Hardware Design Engineer to join our product development team. The candidate will be responsible for designing, developing, validating, and supporting electronic hardware solutions for automotive applications including instrument clusters, displays, controllers, and sensor systems. The ideal candidate should possess strong knowledge of analog and digital circuit design, automotive electronics, PCB development, and hardware validation.",
    responsibilities: [
      "Design automotive electronic hardware from concept to production.",
      "Develop analog and digital circuits for embedded systems.",
      "Create schematics and support PCB layout activities.",
      "Select components and perform design calculations.",
      "Conduct hardware validation and reliability testing.",
      "Perform board bring-up, debugging, and troubleshooting.",
      "Work closely with firmware and mechanical teams.",
      "Support EMC/EMI compliance and environmental testing.",
      "Prepare design documentation and reports.",
      "Participate in customer discussions and technical reviews."
    ],
    qualifications: [
      "B.E / B.Tech / M.Tech in Electronics, Electrical, Instrumentation, or related disciplines.",
      "2–5 years of experience in electronic hardware design.",
      "Strong understanding of analog and digital circuit design.",
      "Experience with microcontroller-based hardware systems.",
      "Knowledge of power supply design and signal conditioning circuits.",
      "Experience in schematic capture and PCB design tools.",
      "Understanding of automotive electronics standards.",
      "Hands-on experience using oscilloscopes, logic analyzers, and multimeters.",
      "Strong troubleshooting and debugging skills."
    ],
    preferredSkills: [
      "Experience in Instrument Clusters and Digital Displays.",
      "Familiarity with CAN, LIN, and automotive communication networks.",
      "Exposure to EMC/EMI testing and compliance requirements.",
      "Knowledge of automotive-grade components.",
      "Experience with Altium Designer, OrCAD, or similar EDA tools.",
      "Understanding of DFMEA and automotive development processes."
    ],
    benefits: [
      "Opportunity to work on advanced automotive electronics products.",
      "Exposure to complete product development lifecycle.",
      "Collaborative engineering environment.",
      "Career advancement and technical growth opportunities.",
      "Opportunity to work with leading automotive OEMs."
    ]
  },
  {
    id: "2",
    slug: "embedded-software-engineer",
    title: "Embedded Software Engineer",
    department: "Engineering & R&D",
    location: "Tech Centre Bengaluru, India",
    type: "Full-Time",
    description: "As an Embedded Software Engineer at Indication Instruments, you will play a crucial role in developing cutting-edge firmware for our next-generation automotive displays and instrument clusters. You will work closely with hardware engineers and product managers to define, design, and implement robust software solutions that drive our intelligent laboratory and automotive automation systems.",
    requirements: [
      "Bachelor's or Master's degree in Computer Science, Electrical Engineering, or related field.",
      "3+ years of professional experience in embedded C/C++ programming.",
      "Hands-on experience with microcontrollers (ARM Cortex-M, PIC, etc.) and RTOS.",
      "Strong understanding of hardware-software integration and debugging using oscilloscopes and logic analyzers.",
      "Experience with communication protocols such as CAN, LIN, SPI, I2C, and UART.",
      "Familiarity with functional safety standards (ISO 26262) is a strong plus."
    ]
  },
  {
    id: "3",
    slug: "production-manager",
    title: "Production Manager",
    department: "Manufacturing",
    location: "Plant 2, Faridabad, India",
    type: "Full-Time",
    description: "The Production Manager will oversee day-to-day manufacturing operations at our state-of-the-art Plant 2 in Faridabad. You will be responsible for optimizing production workflows, ensuring stringent quality control, and maintaining a safe and efficient work environment. Your leadership will be pivotal in scaling our manufacturing capabilities to meet growing global demand.",
    requirements: [
      "Bachelor's degree in Mechanical Engineering, Industrial Engineering, or related discipline.",
      "5+ years of experience in manufacturing management, preferably in automotive or electronics sectors.",
      "Deep understanding of Lean Manufacturing, Six Sigma, and 5S methodologies.",
      "Strong leadership and people management skills, with the ability to motivate large teams.",
      "Excellent problem-solving skills and experience with root cause analysis.",
      "Familiarity with ERP systems and production planning software."
    ]
  },
  {
    id: "4",
    slug: "technical-sales-specialist",
    title: "Technical Sales Specialist",
    department: "Sales",
    location: "Chicago, USA",
    type: "Full-Time",
    description: "As a Technical Sales Specialist, you will be the bridge between our innovative engineering solutions and our clients in North America. You will leverage your technical background to deeply understand customer needs, propose tailored solutions using our instrument clusters and automation products, and drive revenue growth in a highly competitive market.",
    requirements: [
      "Bachelor's degree in Engineering, Business, or a related field with a strong technical aptitude.",
      "3+ years of B2B technical sales or applications engineering experience.",
      "Proven ability to build and maintain strong relationships with key stakeholders and decision-makers.",
      "Excellent communication and presentation skills, capable of explaining complex technical concepts clearly.",
      "Willingness to travel up to 40% within the designated territory.",
      "Experience in the automotive, agricultural machinery, or lab automation industries is a major plus."
    ]
  }
];
