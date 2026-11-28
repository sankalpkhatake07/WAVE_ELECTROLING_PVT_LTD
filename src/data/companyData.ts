export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  solutions: string[];
  applications: string[];
  benefits: string[];
}

export interface Division {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  services: ServiceItem[];
  keyHighlights: string[];
  industrialApplications: string[];
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  workingPrinciple: string;
  features: string[];
  applications: string[];
  benefits: string[];
  specifications: Record<string, string>;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  clientSector: string;
  challenge: string;
  solution: string;
  results: string[];
  image: string;
}

export const COMPANY_INFO = {
  name: 'WAVE ELECTROLING PVT. LTD.',
  shortName: 'Wave Electroling',
  tagline: 'Innovative Engineering | Intelligent Automation | Advanced Technology',
  positioning: 'Engineering practical solutions for industrial and agricultural challenges.',
  brandStatement: 'From machine vision and industrial automation to robotics, electronics and agricultural technology, we develop customized engineering solutions that solve real-world challenges.',
  address: {
    line1: 'Flat No. 3, Swami Samarth Residential',
    line2: 'Jalochi, Baramati',
    city: 'Pune',
    pincode: '413102',
    state: 'Maharashtra',
    country: 'India',
    full: 'Flat No. 3, Swami Samarth Residential, Jalochi, Baramati, Pune – 413102, Maharashtra, India.'
  },
  email: 'waveelectrolingprivatelimited@gmail.com',
  phone: '+91 98810 00000',
  whatsapp: '919881000000',
  vision: 'To become a trusted engineering and technology solutions provider by developing innovative, intelligent and reliable automation systems for industries and agriculture.',
  mission: 'To transform engineering challenges into practical technological solutions through continuous innovation, customized development and advanced engineering.',
  commitment: 'At Wave Electroling Pvt. Ltd., we focus on transforming engineering challenges into practical technological solutions through innovation, intelligent image processing, robotics, automation, electronics and customized hardware and software development.',
  year: '2026'
};

export const DIVISIONS: Division[] = [
  {
    id: 'div-1',
    slug: 'machine-vision-image-processing',
    number: '01',
    title: 'Machine Vision & Image Processing',
    tagline: 'Precision optical inspection, OCR verification and intelligent image processing',
    description: 'We develop high-performance industrial vision systems combining specialized optical setups, gigabit cameras, and real-time algorithmic processing to automate quality inspection, character verification, and flaw detection on modern production lines.',
    heroImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop',
    keyHighlights: [
      'Sub-millimeter optical measurement accuracy',
      'Real-time OCR character verification & comparison',
      'Deep-learning visual surface defect classification',
      'Seamless PLC & industrial buzzer/ejection integration'
    ],
    industrialApplications: [
      'Automotive component quality control',
      'Chassis and engine number verification',
      'High-speed packaging and labelling verification',
      'Continuous surface flaw identification'
    ],
    services: [
      {
        id: '1.1',
        number: '1.1',
        title: 'Industrial Image Processing',
        description: 'Industrial Image Processing involves capturing and analyzing images using cameras and computer-based algorithms to extract useful information and perform automated inspection.',
        solutions: [
          'Image Acquisition through Industrial Cameras',
          'Image Enhancement and Filtering',
          'Noise Reduction and Image Optimization',
          'Grayscale and Binary Image Processing',
          'Edge and Shape Detection',
          'Object Detection and Recognition',
          'Image Segmentation',
          'Real-Time Image Analysis'
        ],
        applications: [
          'Manufacturing Quality Inspection',
          'Component Identification',
          'Industrial Product Inspection',
          'Automated Visual Inspection',
          'Production Line Monitoring'
        ],
        benefits: [
          'Improved inspection accuracy',
          'Reduced manual inspection',
          'Consistent quality monitoring',
          'Faster inspection processes'
        ]
      },
      {
        id: '1.2',
        number: '1.2',
        title: 'OCR & Barcode Inspection',
        description: 'OCR (Optical Character Recognition) and Barcode Inspection systems are designed to read, recognize and verify printed, engraved and marked characters using camera-based technology.',
        solutions: [
          'OCR-Based Character Recognition',
          'Engraved Text Inspection',
          'Barcode and QR Code Scanning',
          'Character Count Verification',
          'Character-by-Character Comparison',
          'Serial Number Verification',
          'Missing and Incorrect Character Detection',
          'Automatic OK / NG Classification',
          'Buzzer and Email Alert Integration'
        ],
        applications: [
          'Automotive Chassis Number Inspection',
          'Engine Number Verification',
          'Product Serial Number Inspection',
          'Manufacturing Traceability',
          'Component Identification'
        ],
        benefits: [
          'Accurate code verification',
          'Reduced human errors',
          'Automated quality control',
          'Improved production traceability'
        ]
      },
      {
        id: '1.3',
        number: '1.3',
        title: 'AI-Based Defect Detection',
        description: 'AI-Based Defect Detection uses artificial intelligence and machine learning techniques to identify defects and irregularities in manufactured products through image analysis.',
        solutions: [
          'AI-Based Visual Inspection',
          'Defect Classification',
          'Surface Defect Detection',
          'Scratch and Crack Detection',
          'Missing Component Detection',
          'Pattern Recognition',
          'Customized AI Inspection Models'
        ],
        applications: [
          'Automotive Components',
          'Electronic Components',
          'Plastic Products',
          'Metal Components',
          'Industrial Manufacturing'
        ],
        benefits: [
          'Automated defect identification',
          'Consistent quality inspection',
          'Reduced manual dependency',
          'Improved defect detection capability'
        ]
      },
      {
        id: '1.4',
        number: '1.4',
        title: 'Automated Quality Inspection',
        description: 'Automated Quality Inspection systems use cameras, sensors, software and automation technologies to inspect products and determine whether they meet predefined quality requirements.',
        solutions: [
          'Camera-Based Product Inspection',
          'Automated Measurement Verification',
          'Component Presence Detection',
          'Product Position Verification',
          'OK / NG Decision Systems',
          'Inspection Data Recording',
          'Alarm and Notification Systems',
          'Production Line Integration'
        ],
        applications: [
          'Automotive Manufacturing',
          'Industrial Production',
          'Electronics Manufacturing',
          'Packaging Industries'
        ],
        benefits: [
          'Improved production quality',
          'Reduced inspection time',
          'Consistent inspection results',
          'Better manufacturing efficiency'
        ]
      }
    ]
  },
  {
    id: 'div-2',
    slug: 'robotics-automation',
    number: '02',
    title: 'Robotics & Automation',
    tagline: 'Custom robotic arm systems and vision-guided kinematic automation',
    description: 'Engineering multi-axis robotic cells and pick-and-place mechanisms integrated with industrial 2D/3D machine vision for high-precision sorting, assembly, and industrial manufacturing automation.',
    heroImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1600&auto=format&fit=crop',
    keyHighlights: [
      'Multi-axis robotic arm kinematic control',
      'Vision-guided dynamic pick and place',
      'Custom pneumatic & mechanical end-effectors',
      'Industrial robot programming & cell safety logic'
    ],
    industrialApplications: [
      'High-speed sorting and packaging lines',
      'Precision mechanical component assembly',
      'Machine tending and automated transfer',
      'Quality rejection and bin-picking cells'
    ],
    services: [
      {
        id: '2.1',
        number: '2.1',
        title: 'Industrial Robotic Arm',
        description: 'Industrial Robotic Arm solutions are designed to automate repetitive, precise and application-specific industrial operations.',
        solutions: [
          'Customized Robotic Arm Development',
          'Robotic Arm Integration',
          'Industrial Robot Applications',
          'Multi-Axis Robotic Systems',
          'End-Effector Integration',
          'Customized Robotic Mechanisms'
        ],
        applications: [
          'Manufacturing Assembly Lines',
          'Material Handling',
          'Component Transfer',
          'Industrial Automation',
          'Machine Tending'
        ],
        benefits: [
          'Improved manufacturing precision',
          'Consistent operational speed',
          'Reduced manual labor requirements',
          'Enhanced production efficiency'
        ]
      },
      {
        id: '2.2',
        number: '2.2',
        title: 'Robotic Arm Programming',
        description: 'Robotic Arm Programming involves developing motion sequences, task logic and control algorithms to operate robotic arms efficiently for specific tasks.',
        solutions: [
          'Trajectory Planning and Motion Control',
          'Task-Specific Robot Programming',
          'Coordinate Calibration',
          'Sensor and Vision System Integration',
          'Safety Logic and Interlocking',
          'Robot-PLC Communication'
        ],
        applications: [
          'Pick and Place Operations',
          'Assembly Automation',
          'Industrial Machine Feeding',
          'Sorting Systems'
        ],
        benefits: [
          'Optimized cycle times',
          'Smooth robot movement',
          'Customizable task operations',
          'Reliable automation workflows'
        ]
      },
      {
        id: '2.3',
        number: '2.3',
        title: 'Vision-Guided Robotics',
        description: 'Vision-Guided Robotics integrates camera systems with robotic arms to provide visual feedback for locating, orienting and handling objects dynamically.',
        solutions: [
          'Camera-Based Object Localization',
          'Part Coordinate Identification',
          'Dynamic Tracking and Picking',
          'Orientation and Angle Detection',
          'Vision-Robot Calibration',
          'Defect Rejection Mechanisms'
        ],
        applications: [
          'Part Sorting and Classification',
          'Random Component Picking',
          'Packaging and Packaging Inspection',
          'Assembly Automation'
        ],
        benefits: [
          'Flexibility in handling unoriented parts',
          'Elimination of mechanical fixtures',
          'Higher adaptability to part variations',
          'Combined inspection and handling'
        ]
      },
      {
        id: '2.4',
        number: '2.4',
        title: 'Pick & Place Automation',
        description: 'Pick & Place Automation systems transfer parts or products from one location to another using robotic mechanisms or specialized linear Cartesian units.',
        solutions: [
          'High-Speed Pick and Place Units',
          'Custom Grippers and Vacuum Systems',
          'Conveyor-Based Infeed and Outfeed',
          'Multi-Station Component Transfer',
          'Synchronized Part Sorting'
        ],
        applications: [
          'Packaging and Bottling Lines',
          'Electronics Assembly Lines',
          'Automotive Parts Handling',
          'Agricultural Product Transfer'
        ],
        benefits: [
          'High throughput and continuous operation',
          'Minimized product damage',
          'Lower operational overhead',
          'Scalable production output'
        ]
      }
    ]
  },
  {
    id: 'div-3',
    slug: 'electronics-pcb-engineering',
    number: '03',
    title: 'Electronics & PCB Engineering',
    tagline: 'Custom schematic design, multi-layer layout, and embedded firmware',
    description: 'Providing comprehensive electronics hardware design from schematic capture and multi-layer impedance-controlled PCB layout to component assembly, testing, and real-time microcontroller firmware integration.',
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    keyHighlights: [
      'Multi-layer high-speed industrial PCB design',
      'SMD & through-hole precision prototype assembly',
      'Robust industrial microcontroller & DSP firmware',
      'EMC/EMI compliant architecture & testing'
    ],
    industrialApplications: [
      'Custom industrial controller motherboards',
      'Sensor acquisition and data conversion modules',
      'Specialized automotive testing fixtures',
      'Smart agricultural electronic controls'
    ],
    services: [
      {
        id: '3.1',
        number: '3.1',
        title: 'PCB Design',
        description: 'Custom schematic design and multi-layer printed circuit board layout tailored to specific mechanical constraints and electrical performance standards.',
        solutions: [
          'Schematic Design & Simulation',
          'Single, Double & Multi-Layer PCB Layout',
          'Component Footprint Library Management',
          'Design for Manufacturing (DFM) Review',
          'Signal & Power Integrity Optimization',
          'Gerber and BOM Generation'
        ],
        applications: [
          'Industrial Automation Electronics',
          'Automotive Sensor Controllers',
          'Smart Agricultural Electronic Systems',
          'Embedded IoT Gateways'
        ],
        benefits: [
          'Compact, noise-immune PCB topologies',
          'High thermal and electrical stability',
          'Rapid turn-around from concept to fabrication files',
          'Strict adherence to industrial safety clearances'
        ]
      },
      {
        id: '3.2',
        number: '3.2',
        title: 'PCB Manufacturing',
        description: 'Coordination and quality oversight of precision bare PCB board manufacturing conforming to tight tolerances and high-temperature industrial environments.',
        solutions: [
          'FR4, Aluminum & Specialized Substrates',
          'Controlled Impedance Fabrication',
          'HASL, ENIG & Immersion Gold Surface Finishes',
          'High-Density Interconnect (HDI) Standards',
          'Flying Probe & E-Test Verification'
        ],
        applications: [
          'High-Reliability Industrial Power Supplies',
          'Harsh-Environment Automotive Controls',
          'High-Frequency Vision Sensor Carrier Boards'
        ],
        benefits: [
          'Industrial-grade copper peel resistance',
          'Superior solderability and shelf life',
          'Reliable thermal dissipation characteristics'
        ]
      },
      {
        id: '3.3',
        number: '3.3',
        title: 'PCB Assembly',
        description: 'Precision component placement and soldering services covering surface mount technology (SMT) and through-hole components for engineering prototypes and pilot batches.',
        solutions: [
          'Fine-Pitch SMT Stencil Printing & Reflow',
          'Through-Hole Hand and Wave Soldering',
          'BGA and QFN Precision Placement',
          'Automated Optical Inspection (AOI)',
          'Functional Board-Level Power & Signal Testing'
        ],
        applications: [
          'Engineering Evaluation Boards',
          'Pilot Production Runs',
          'Custom Sensor Interface Units'
        ],
        benefits: [
          'Zero-defect soldering standards',
          'Rapid turnaround for hardware validation',
          'Comprehensive post-assembly QA testing'
        ]
      },
      {
        id: '3.4',
        number: '3.4',
        title: 'Embedded System Development',
        description: 'End-to-end development of dedicated firmware, real-time operating systems, and device drivers on 8-bit, 16-bit, and 32-bit ARM/ESP32/STM32 architectures.',
        solutions: [
          'Firmware Development in Embedded C / C++',
          'Hardware Abstraction & Driver Integration',
          'Communication Protocols (CAN, RS485, Modbus, I2C, SPI)',
          'Real-Time Operating System (RTOS) Implementation',
          'Low-Power Sleep and Watchdog Architecture',
          'In-System Field Firmware Upgradeability'
        ],
        applications: [
          'Industrial Process Controllers',
          'Automotive Diagnostic Tools',
          'Motor Control and Inverter Drives',
          'Agricultural Machine Automation'
        ],
        benefits: [
          'Deterministic real-time responsiveness',
          'Fail-safe watchdog and recovery mechanisms',
          'Seamless interoperability with PLC & SCADA'
        ]
      }
    ]
  },
  {
    id: 'div-4',
    slug: 'automotive-inspection-systems',
    number: '04',
    title: 'Automotive Inspection Systems',
    tagline: 'Defect-free electrical, wiring harness, and optical chassis validation',
    description: 'Delivering dedicated automated test benches for automotive OEMs and tier-1 suppliers, guaranteeing 100% electrical continuity, pin seating correctness, and engraved character traceability.',
    heroImage: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1600&auto=format&fit=crop',
    keyHighlights: [
      'Multi-point high-speed wiring harness continuity check',
      'Pin presence, orientation & depth verification',
      'High-contrast dot-peen & laser chassis OCR decoding',
      'Instant audible/visual OK/NG operator feedback'
    ],
    industrialApplications: [
      'Two-wheeler and commercial vehicle wiring looms',
      'Engine block VIN and serial marking verification',
      'Under-hood fuse box and relay pin confirmation',
      'Instrument cluster and sensor connector assembly'
    ],
    services: [
      {
        id: '4.1',
        number: '4.1',
        title: 'Wiring Harness Inspection',
        description: 'Specialized testing systems engineered to inspect automotive wire harnesses for open circuits, short circuits, miswiring, and terminal lock engagements.',
        solutions: [
          'Comprehensive Wire-to-Wire Continuity Testing',
          'Miswire and Cross-Connection Identification',
          'Resistance Threshold Measurement',
          'Audio-Visual OK / NG Indicator Integration',
          'Inspection Log Generation for Traceability'
        ],
        applications: [
          'Automotive Wiring Harness Manufacturing',
          'EV Battery Cable Testing',
          'Appliance Wiring Assemblies'
        ],
        benefits: [
          '100% testing coverage before shipment',
          'Complete elimination of electrical field recalls',
          'Accelerated operator cycle times'
        ]
      },
      {
        id: '4.2',
        number: '4.2',
        title: 'Electrical Continuity Testing',
        description: 'High-speed automated electrical test fixtures verifying continuous paths and detecting micro-breaks across complex wiring looms.',
        solutions: [
          'High-Voltage Insulation Resistance Testing',
          'Contact Resistance Measurement',
          'Multi-Channel Scanning Fixtures',
          'Color-Coded Terminal Guidance Screens'
        ],
        applications: [
          'Commercial Vehicle Harness Assemblies',
          'Switchgear and Relay Boards',
          'Control Cabinet Interconnects'
        ],
        benefits: [
          'Eliminates intermittent electrical faults',
          'Reliable operation under vibration standards',
          'Automatic test certificate generation'
        ]
      },
      {
        id: '4.3',
        number: '4.3',
        title: 'Pin & Connector Verification',
        description: 'Combined optical and tactile inspection checking connector terminal insertion depth, bent pins, missing seals, and keyway orientations.',
        solutions: [
          'High-Resolution Camera Terminal Imaging',
          'Spring-Loaded Contact Pin Blocks',
          'Secondary Lock Insertion Verification',
          'Color Seal Presence Detection'
        ],
        applications: [
          'Automotive ECU Connectors',
          'Sensor and Actuator Harness Plugs',
          'Industrial Multipole Connectors'
        ],
        benefits: [
          'Prevents terminal push-out failures',
          'Guarantees IP67/IP69K sealing readiness',
          'Zero-defect mating during final vehicle assembly'
        ]
      },
      {
        id: '4.4',
        number: '4.4',
        title: 'Automotive Engraving OCR Inspection',
        description: 'Vision-guided optical character recognition systems built specifically to decode engraved, cast, dot-peen, and laser-marked characters on metallic and plastic surfaces.',
        solutions: [
          'Dot-Peen VIN Character Extraction',
          'Cast Engine Number Normalization',
          'High-Angle Low-Glare Ring Illumination',
          'Database Cross-Matching with ERP/MES',
          'Automatic Pneumatic Rejection Gate Triggers'
        ],
        applications: [
          'Vehicle Chassis & Frame VIN Verification',
          'Engine Cylinder Head Serial Tracking',
          'Transmission Housing Marking Quality'
        ],
        benefits: [
          'Accurate reading even on uneven cast surfaces',
          'Prevents mismatched vehicle documentation',
          'Fully automated regulatory traceability'
        ]
      }
    ]
  },
  {
    id: 'div-5',
    slug: 'agriculture-technology-products',
    number: '05',
    title: 'Agriculture Technology & Products',
    tagline: 'Practical automation for high-yield farming and irrigation manufacturing',
    description: 'Pioneering agricultural automation machines that eliminate repetitive manual nursery work and deliver high-precision inline quality control for irrigation pipe manufacturing.',
    heroImage: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1600&auto=format&fit=crop',
    keyHighlights: [
      'Automated vision-based sugarcane node and bud detection',
      'High-speed pneumatic sugarcane node cutting knife',
      'Continuous inline flat drip emitter defect inspection',
      '360-degree round drip irrigation hole verification'
    ],
    industrialApplications: [
      'Commercial sugarcane seedling nurseries',
      'Drip irrigation extrusion plants',
      'Automated seed planting & sorting lines',
      'Agro-processing material handling'
    ],
    services: [
      {
        id: '5.1',
        number: '5.1',
        title: 'Sugarcane Bud Detection & Cutting Machine',
        description: 'An advanced automated machine combining smart sensors, industrial cameras, and pneumatic cutters to detect individual sugarcane nodes and separate single-bud planting setts with zero damage.',
        solutions: [
          'Computer Vision Sugarcane Bud Recognition',
          'Pneumatic High-Speed Cutting Cylinder Integration',
          'Automatic Cane Feeding and Orientation Rollers',
          'Debris and Defect Node Ejection'
        ],
        applications: [
          'High-Yield Sugarcane Tissue Nurseries',
          'Commercial Cane Seed Preparation Centers',
          'Cooperative Sugar Mills'
        ],
        benefits: [
          'Replaces 8–10 manual cutting laborers per machine',
          'Eliminates human cutting injuries entirely',
          'Consistent node cutting lengths for mechanized planting',
          'Significant savings in seed cane volume per acre'
        ]
      },
      {
        id: '5.2',
        number: '5.2',
        title: 'Flat Drip Inspection System',
        description: 'Inline optical inspection system installed directly on high-speed drip pipe extrusion lines to verify flat emitter spacing, weld integrity, and hole punching.',
        solutions: [
          'High-Speed Linear Camera Inspection',
          'Emitter Pitch and Distance Calculation',
          'Punched Hole Dimension Verification',
          'Real-Time Rejection Alarm & Extrusion Pause'
        ],
        applications: [
          'Flat Drip Lateral Extrusion Lines',
          'Inline Irrigation Pipe QA'
        ],
        benefits: [
          'Detects missing or misaligned emitters instantly',
          'Prevents miles of substandard pipe reels',
          'Guarantees uniform field water discharge'
        ]
      },
      {
        id: '5.3',
        number: '5.3',
        title: 'Round Drip Inspection System',
        description: 'Camera and sensor system engineered for cylindrical round drip irrigation pipes to monitor cylindrical dripper insertion and hole drilling accuracy.',
        solutions: [
          'Multi-Angle Cylindrical Pipe Visual Coverage',
          'Dripper Insertion Position Verification',
          'Drilled Discharge Orifice Quality Checking',
          'Automated Defect Tagging'
        ],
        applications: [
          'Round Drip Irrigation Production Lines',
          'Heavy-Duty Agricultural Tubing Manufacturing'
        ],
        benefits: [
          '100% inspection of continuous extrusion',
          'Maintains ISO/IS irrigation standard compliance',
          'Minimizes raw material plastic wastage'
        ]
      },
      {
        id: '5.4',
        number: '5.4',
        title: 'Agricultural Automation',
        description: 'Custom machinery, electro-pneumatic automation, and embedded smart controllers tailored specifically to modernize farm processing and nursery operations.',
        solutions: [
          'Custom Nursery Mechanization Systems',
          'Camera-Based Crop Sorting and Grading',
          'Custom Agricultural Control Panels',
          'Integrated Field Sensors and Actuators'
        ],
        applications: [
          'Commercial Nurseries & Greenhouses',
          'Post-Harvest Sorting Facilities',
          'Agri-Equipment OEMs'
        ],
        benefits: [
          'Lowers agricultural labor dependencies',
          'Enhances crop processing throughput',
          'Tailored to regional crop varieties and conditions'
        ]
      }
    ]
  },
  {
    id: 'div-6',
    slug: 'custom-engineering-solutions',
    number: '06',
    title: 'Custom Engineering Solutions',
    tagline: 'Turnkey industrial automation, embedded hardware, and bespoke software',
    description: 'Bridging mechanical, electronic, and software domains to deliver tailored turnkey machines, control panels, Python industrial software, and factory floor monitoring systems.',
    heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop',
    keyHighlights: [
      'Tailored electro-mechanical machine prototyping',
      'Python, C++ & OpenCV industrial application engineering',
      'PLC, HMI & SCADA industrial control panels',
      'End-to-end factory system commissioning'
    ],
    industrialApplications: [
      'Special purpose machines (SPM)',
      'Legacy equipment retrofitting and automation',
      'Industrial IoT telemetry & data acquisition',
      'Factory floor execution software'
    ],
    services: [
      {
        id: '6.1',
        number: '6.1',
        title: 'Custom Hardware Development',
        description: 'Design and construction of customized industrial control hardware, specialized sensor interfaces, and purpose-built electronic enclosures.',
        solutions: [
          'Custom Sensor Interface Boards',
          'Embedded Controller Modules',
          'Industrial Relay & Actuator Driver Systems',
          'Rapid Functional Hardware Prototyping',
          'Enclosure Integration & Environmental Hardening'
        ],
        applications: [
          'Special Purpose Machinery (SPM)',
          'Robotics End-Effector Control',
          'Factory Automation Retrofits'
        ],
        benefits: [
          'Built precisely to the machine mechanical envelope',
          'Direct sensor interfacing without intermediate convertors',
          'Long-term hardware repairability and ownership'
        ]
      },
      {
        id: '6.2',
        number: '6.2',
        title: 'Software Development',
        description: 'Industrial-grade software engineering delivering desktop GUIs, computer vision pipelines, PLC communication layers, and local SQL/database logging.',
        solutions: [
          'Python, C++ & Qt Industrial Desktop GUIs',
          'Image Processing & Computer Vision Pipelines',
          'Modbus / Ethernet-IP / OPC-UA Communication Drivers',
          'Production Inspection Data Logging & Reporting',
          'Automated Email & Telegram Shift Summary Alerts'
        ],
        applications: [
          'Machine Operator Touchscreen Stations',
          'Plant Quality Control Server Dashboards',
          'Automated Inspection Test Benches'
        ],
        benefits: [
          'Intuitive operator interfaces minimizing training',
          'Deterministic machine cycle synchronization',
          'Extensible code architecture ready for future upgrades'
        ]
      },
      {
        id: '6.3',
        number: '6.3',
        title: 'Industrial Automation',
        description: 'Comprehensive automation engineering including PLC logic programming, electrical control panel fabrication, pneumatic circuitry, and plant commissioning.',
        solutions: [
          'PLC Logic Architecture (Siemens, Delta, Mitsubishi)',
          'HMI Touchscreen Application Design',
          'Electrical Control Panel Fabrication & Wiring',
          'Pneumatic and Hydraulic Valve Integration',
          'On-Site Machine Commissioning and Operator Training'
        ],
        applications: [
          'Automotive Parts Assembly Lines',
          'Continuous Extrusion & Packaging Plants',
          'Metal Stamping & Machine Tending Cells'
        ],
        benefits: [
          'Maximized production uptime and safety interlocks',
          'Consistent component cycle performance',
          'Comprehensive electrical schematic documentation'
        ]
      }
    ]
  }
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    slug: 'sugarcane-bud-detection-cutting-machine',
    name: 'Sugarcane Bud Detection & Cutting Machine',
    category: 'Agriculture Technology & Products',
    tagline: 'Vision-guided automated node separation for high-yield nursery planting',
    overview: 'The Sugarcane Bud Detection and Cutting Machine is an intelligent automated agricultural machine developed by Wave Electroling Pvt. Ltd. The system combines industrial vision sensors and high-speed electro-pneumatic cutters to identify sugarcane nodes in real-time, singulating high-viability single-bud setts while discarding defective or damaged cane segments.',
    workingPrinciple: 'Sugarcane stalks are introduced through feed rollers into the inspection zone. A high-resolution imaging module captures surface geometry, utilizing optimized edge-detection and morphological recognition algorithms to detect the exact node position and bud eye. The controller calculates the optimal cut offset and fires a pneumatic rotary/guillotine blade within milliseconds, cleanly separating the bud sett without crushing internal vascular bundles.',
    features: [
      'High-speed optical camera inspection chamber',
      'Intelligent node and eye localization algorithm',
      'Pneumatic clean-shear cutting mechanism preventing fiber crush',
      'Continuous motorized feed roller mechanism',
      'Automated rejection chute for damaged cane segments',
      'Robust industrial steel frame built for nursery environments',
      'Touchscreen operator interface with piece counter and diagnostics'
    ],
    applications: [
      'Commercial sugarcane seedling tissue culture nurseries',
      'Sugar factory seed propagation programs',
      'Contract farming seed preparation hubs',
      'Research and agricultural universities'
    ],
    benefits: [
      'Replaces manual chopping, boosting daily output by up to 8x',
      'Eliminates severe blade injuries common in manual nursery operations',
      'Preserves 85%+ bud germination viability through non-impact clean cutting',
      'Saves up to 60% of seed cane biomass compared to whole-cane planting'
    ],
    specifications: {
      'Inspection Technology': 'High-Resolution Optical Vision Camera',
      'Cutting Actuator': 'Pneumatic Industrial Double-Acting Cylinder',
      'Processing Speed': 'Continuous motorized infeed with rapid cycle cutting',
      'Control System': 'Embedded Controller with Operator Touchscreen GUI',
      'Power Requirement': 'Single Phase / Three Phase standard industrial supply',
      'Frame Construction': 'Heavy-Duty Powder Coated Industrial Mild Steel'
    },
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'prod-2',
    slug: 'flat-drip-inspection-system',
    name: 'Flat Drip Inspection System',
    category: 'Agriculture Technology & Products',
    tagline: 'High-speed inline optical quality assurance for flat emitter irrigation pipes',
    overview: 'Engineered for continuous drip irrigation pipe extrusion plants, the Flat Drip Inspection System monitors flat drippers welded inside the pipe at line speeds up to several hundred meters per minute. The system detects missing drippers, incorrect pitch spacing, and perforation misalignment with zero line slowdown.',
    workingPrinciple: 'As the polyethylene pipe is extruded and emitters are welded internally, the pipe passes through a specialized optical inspection tunnel with high-frequency backlit illumination. The machine vision camera captures continuous frames, immediately calculating emitter interval distances and hole perforation geometry. If an anomaly is detected, the system triggers an instantaneous audible buzzer, marks the reel coordinate, and logs the defect for quality records.',
    features: [
      'High-speed line-scan or high-frame-rate area cameras',
      'Uniform contrast-enhancing LED backlight tunnel',
      'Sub-millimeter pitch measurement between consecutive emitters',
      'Perforation hole circularity and presence verification',
      'Integrated audible alarm and optical beacon tower',
      'Digital encoder integration for precise defect distance tagging',
      'Historical production run export via USB and local network'
    ],
    applications: [
      'Flat drip irrigation lateral extrusion production lines',
      'Quality assurance verification cells in pipe manufacturing plants',
      'Extrusion line commissioning and speed calibration'
    ],
    benefits: [
      'Guarantees 100% reels comply with strict agricultural irrigation standards',
      'Eliminates customer field complaints regarding blocked or missing drippers',
      'Reduces extrusion scrap by alerting operators the moment welder timing drifts',
      'Delivers automated batch quality reports for client verification'
    ],
    specifications: {
      'Detection Capability': 'Emitter presence, pitch spacing, hole perforation',
      'Camera Resolution': 'Industrial High-Speed Optical Sensor',
      'Line Speed Capability': 'Synchronized to standard extrusion speeds via rotary encoder',
      'Alert Mechanism': 'High-decibel audible buzzer, LED tower, digital alarm output',
      'Data Interface': 'Touchscreen display with CSV/PDF quality report export'
    },
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'prod-3',
    slug: 'round-drip-inspection-system',
    name: 'Round Drip Inspection System',
    category: 'Agriculture Technology & Products',
    tagline: 'Comprehensive 360-degree inline inspection for cylindrical dripper pipes',
    overview: 'The Round Drip Inspection System provides automated visual and dimensional validation for heavy-wall cylindrical drip irrigation pipes. It ensures that cylindrical drippers are firmly seated, properly positioned, and correctly drilled without structural flash or burrs.',
    workingPrinciple: 'The cylindrical pipe moves through a multi-angle inspection manifold providing circumferential coverage. Advanced image processing algorithms analyze the internal silhouette and external drill marks, confirming emitter position, drill orifice diameter, and wall uniformity. Unconforming pipe segments trigger immediate rejection flags.',
    features: [
      'Multi-camera or radial mirror optical configuration for cylindrical inspection',
      'Precise measurement of drill hole diameter and burr presence',
      'Internal cylindrical dripper seating position verification',
      'Real-time OK / NG classification logic',
      'Automated defect reel logging and scrap mitigation'
    ],
    applications: [
      'Round drip irrigation lateral manufacturing plants',
      'Heavy-wall agricultural and landscape pipe production',
      'Extrusion line continuous process quality monitoring'
    ],
    benefits: [
      'Maintains uniform water discharge rates across irrigation installations',
      'Prevents clogged drill holes from reaching farm customers',
      'Drastically cuts down post-extrusion manual sample inspection',
      'Protects company brand reputation for high-tier agricultural export markets'
    ],
    specifications: {
      'Pipe Type Supported': 'Standard cylindrical round drip lateral pipes',
      'Verification Metrics': 'Dripper insertion distance, orifice hole circularity and burrs',
      'User Interface': 'Industrial panel PC with touch-screen controls',
      'Enclosure Rating': 'IP54 splash-resistant industrial enclosure'
    },
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'prod-4',
    slug: 'automotive-ocr-inspection-system',
    name: 'Automotive OCR Inspection System',
    category: 'Automotive Inspection Systems',
    tagline: 'High-accuracy alphanumeric verification for stamped, cast, and laser-marked components',
    overview: 'Designed for automotive OEMs and tier-one powertrain/chassis manufacturers, this optical inspection system decodes dot-peen, engraved, stamped, and laser-marked Vehicle Identification Numbers (VIN) and serial codes on metallic surfaces, comparing characters against central production databases.',
    workingPrinciple: 'A heavy-duty camera with polarized directional illumination captures high-contrast images of engraved text on shiny, textured, or curved metal substrates. The software applies specialized character enhancement filters and a pre-trained character verification model to extract each symbol, confirming string length, font layout, and character validity before generating an OK/NG signal.',
    features: [
      'High-resolution industrial sensor with polarized anti-glare lighting',
      'Character-by-character comparison against planned ERP work orders',
      'Robust recognition of dot-peen, stamped, and laser markings',
      'Automatic OK / NG decision with pneumatic lockouts and buzzer',
      'Image and audit log archiving for every processed chassis',
      'MES/ERP database connectivity over industrial Ethernet'
    ],
    applications: [
      'Vehicle chassis number inspection',
      'Engine block and transmission casting serial identification',
      'Tier-1 automotive subassembly tracking',
      'Regulatory compliance traceability'
    ],
    benefits: [
      'Guarantees 100% error-free vehicle identification numbers',
      'Eliminates expensive shipping holds caused by typographical errors',
      'Operates reliably even on rough cast-iron and stamped steel finishes',
      'Provides permanent digital inspection logs for regulatory audits'
    ],
    specifications: {
      'Marking Types': 'Dot-peen, laser engraved, stamped, cast alphanumeric',
      'Cycle Time': '< 300 ms per complete code verification',
      'Connectivity': 'Ethernet, Digital I/O, Modbus TCP, RS232',
      'Database Sync': 'Direct SQL / CSV / ERP database integration'
    },
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'prod-5',
    slug: 'wiring-harness-inspection-system',
    name: 'Wiring Harness Inspection System',
    category: 'Automotive Inspection Systems',
    tagline: 'Comprehensive electrical continuity and terminal positioning test bench',
    overview: 'An integrated multi-point electrical test fixture engineered to validate complex automotive and appliance wiring harnesses. The system verifies wire-to-wire continuity, detects shorts or crossed circuits, and validates connector terminal pin seating in one simultaneous operation.',
    workingPrinciple: 'The operator snaps wire harness connectors into dedicated custom test mating blocks equipped with spring-loaded gold test probes. The microcontroller-driven test matrix scans hundreds of electrical interconnects in a fraction of a second, measuring contact resistance and validating schematic routing against the golden netlist.',
    features: [
      'Multi-channel high-speed electrical continuity matrix',
      'Cross-wire and short-circuit instant localization',
      'Spring-loaded connector mating blocks with LED guidance',
      'Visual interactive touchscreen schematic with color-coded fault pinpointing',
      'Automatic label print release upon successful OK test pass',
      'Comprehensive error log recording wire harness ID and timestamp'
    ],
    applications: [
      'Two-wheeler, four-wheeler, and commercial vehicle wiring looms',
      'Electric vehicle high-voltage sub-harness testing',
      'Industrial machinery and control cabinet cable assemblies'
    ],
    benefits: [
      'Guarantees zero defective wire harnesses leave the production floor',
      'Dramatically reduces operator testing time compared to manual multi-meters',
      'Pinpoints the exact terminal location of any detected fault instantly',
      'Ensures compliance with automotive TS 16949 quality guidelines'
    ],
    specifications: {
      'Test Points': 'Configurable from 32 to 512+ test channels',
      'Scan Time': '< 150 ms across full harness network',
      'Fault Detection': 'Open circuit, short circuit, miswired pins, high resistance',
      'User Interface': 'Industrial Touchscreen with pass/fail indicator lamp'
    },
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'prod-6',
    slug: 'vision-guided-robotic-systems',
    name: 'Vision-Guided Robotic Systems',
    category: 'Robotics & Automation',
    tagline: 'Autonomous robotic kinematic cells with 2D/3D dynamic target localization',
    overview: 'A turnkey industrial automation cell integrating multi-axis articulated or SCARA robotic arms with high-precision machine vision cameras. The system enables robots to locate randomly oriented components on conveyors, calculate spatial coordinates, and perform precise pick-and-place, assembly, or defect rejection.',
    workingPrinciple: 'An overhead or robot-mounted camera captures the working area. Machine vision software calculates part position (X, Y), angular rotation (Theta), and height (Z), immediately transmitting coordinate offsets to the robot controller via high-speed Ethernet communication. The robot adjusts its trajectory in real-time to grasp parts smoothly.',
    features: [
      'Multi-axis articulated robot or SCARA integration',
      'Calibrated camera-to-robot coordinate conversion',
      'Custom pneumatic, mechanical, or vacuum end-of-arm tooling',
      'Dynamic conveyor belt tracking and picking logic',
      'Full safety light-curtain and interlocked cage enclosure',
      'Integrated touch HMI for recipe management and motion jogging'
    ],
    applications: [
      'Automated component bin-picking and sorting',
      'High-speed packaging and cartoning',
      'Machine tending for CNC mills and plastic injection machines',
      'Automated inspection reject segregation'
    ],
    benefits: [
      'Eliminates expensive mechanical bowl feeders and dedicated part fixtures',
      'Effortlessly handles frequent production line changeovers via software recipes',
      'Runs 24/7 with repeatable sub-millimeter placement accuracy',
      'Reduces manufacturing labor costs while improving occupational safety'
    ],
    specifications: {
      'Robot Types': '6-Axis Articulated / SCARA / Cartesian Gantries',
      'Vision Tracking': '2D / 2.5D Area Vision with dynamic coordinate streaming',
      'Payload Capacity': 'Configured from 3 kg up to 50 kg applications',
      'Cycle Rate': 'Up to 60+ picks per minute depending on kinematic path'
    },
    image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=1200&auto=format&fit=crop'
  }
];

export const INDUSTRIES = [
  {
    title: 'Automotive Manufacturing',
    description: 'Chassis VIN verification, wire harness testing, connector seating, engine block inspection, and automated assembly cells.',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Industrial Manufacturing',
    description: 'Special purpose machinery, automated quality inspection, robotic pick-and-place, and factory workflow automation.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Electronics Manufacturing',
    description: 'PCB design, SMT board inspection, component presence verification, and embedded microcontroller hardware.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Agricultural Technology',
    description: 'Automated sugarcane bud cutting machines, nursery mechanization, and smart agricultural sorting equipment.',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Irrigation Equipment Manufacturing',
    description: 'Continuous inline optical inspection systems for flat drip and round drip lateral irrigation pipe extrusion lines.',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Packaging Industries',
    description: 'High-speed OCR expiration date verification, barcode scanning, seal presence, and automated sorting.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Research & Development',
    description: 'Prototype hardware fabrication, custom computer vision algorithms, and embedded electronic testing benches.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=800&auto=format&fit=crop'
  }
];

export const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Customized Engineering',
    description: 'Solutions developed according to specific application requirements rather than rigid one-size-fits-all hardware packages.'
  },
  {
    number: '02',
    title: 'Integrated Hardware & Software',
    description: 'Combining electronics, embedded systems, image processing and software development seamlessly under one roof.'
  },
  {
    number: '03',
    title: 'Application-Oriented Development',
    description: 'Deeply focused on practical industrial and agricultural requirements with tangible manufacturing return on investment.'
  },
  {
    number: '04',
    title: 'Intelligent Automation',
    description: 'Leveraging machine vision, robotics and real-time control systems to continuously optimize manufacturing speed and quality.'
  },
  {
    number: '05',
    title: 'Quality & Reliability',
    description: 'Uncompromising engineering standards, fail-safe architectures, and dedicated long-term technical support.'
  }
];

export const DEVELOPMENT_PROCESS = [
  {
    step: '01',
    title: 'Understand',
    description: 'Understand customer requirements, operational cycle times, part geometries, and technical challenges.'
  },
  {
    step: '02',
    title: 'Design',
    description: 'Develop the engineering concept, mechanical CAD, optical lighting geometry, electronics schematic, and software pipeline.'
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Fabricate hardware, assemble electrical panels, program microcontrollers/PLCs, and implement computer vision algorithms.'
  },
  {
    step: '04',
    title: 'Test & Deliver',
    description: 'Validate functionality with live production samples, conduct stress endurance tests, and complete site commissioning.'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Automated Sugarcane Bud Cutting & Singulation Machine',
    category: 'Agricultural Technology',
    clientSector: 'Commercial Agri-Nursery & Sugarcane Mills',
    challenge: 'Manual bud preparation is labor-intensive, hazardous, and yields inconsistent sett lengths causing poor germination.',
    solution: 'Designed and fabricated an automated vision-guided cutting system featuring computer vision bud detection and rapid pneumatic shear.',
    results: [
      'Multiplied daily cutting throughput by up to 8x',
      'Zero operator blade injuries',
      'Maintained 85%+ germination viability rate'
    ],
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'proj-2',
    title: 'High-Speed Inline Flat Drip Irrigation Inspection System',
    category: 'Machine Vision',
    clientSector: 'Irrigation Pipe Extrusion Manufacturer',
    challenge: 'Undetected missing or misaligned emitters on high-speed extrusion lines caused severe reel scrapping and farmer field complaints.',
    solution: 'Engineered a high-speed optical vision tunnel with custom LED backlight and encoder-synchronized distance analysis.',
    results: [
      'Continuous 100% inspection at full production speed',
      'Immediate acoustic and beacon alarms for out-of-spec pitch',
      'Significant reduction in extruded polymer waste'
    ],
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'proj-3',
    title: 'Automotive Engine & Chassis VIN OCR Verification System',
    category: 'Automotive Inspection',
    clientSector: 'Automotive Component OEM',
    challenge: 'Dot-peen engraved characters on metallic cast parts often had low contrast and glare, leading to occasional human verification error.',
    solution: 'Deployed polarized anti-glare illumination paired with robust character recognition software directly integrated into the factory ERP.',
    results: [
      '100% verification accuracy across metallic substrates',
      'Automated pass/fail gate preventing uninspected chassis dispatch',
      'Complete digital traceability audit logs stored locally'
    ],
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'proj-4',
    title: 'Multi-Point Wiring Harness Continuity & Pin Inspection Bench',
    category: 'Automotive Inspection',
    clientSector: 'Automotive Electrical Harness Manufacturer',
    challenge: 'Manual continuity beepers were slow and could not reliably catch intermittent micro-shorts or unseated connector pins.',
    solution: 'Engineered a modular multi-channel test fixture with custom spring-pin mating blocks and an intuitive touchscreen operator interface.',
    results: [
      'Complete harness scan completed in under 200 milliseconds',
      'Pinpoint screen feedback on exact wire pin faults',
      'Automated OK quality label printing on pass'
    ],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'proj-5',
    title: 'Vision-Guided Robotic Pick and Place Cell',
    category: 'Robotics',
    clientSector: 'Industrial Assembly & Packaging',
    challenge: 'Random orientation of incoming parts on conveyors required manual orienting before feeding into downstream machines.',
    solution: 'Integrated an industrial articulated robotic arm with an overhead vision camera that dynamically determines part position and rotation.',
    results: [
      'Continuous high-speed picking directly from moving belts',
      'Eliminated mechanical feeder bowls and frequent jams',
      'Rapid recipe changeover for different component SKUs'
    ],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'proj-6',
    title: 'Custom Industrial Controller Motherboard & Firmware',
    category: 'Electronics',
    clientSector: 'Industrial Automation OEM',
    challenge: 'Off-the-shelf PLCs were too bulky and expensive for specialized distributed control units requiring custom sensor filtering.',
    solution: 'Designed a custom 4-layer noise-immune microcontroller board with RS-485, CAN, digital isolated I/O, and dedicated real-time C firmware.',
    results: [
      'Compact footprint fitting within tight machine enclosures',
      'Substantial hardware cost reduction for serial production',
      'Enhanced immunity to harsh electrical EMI noise'
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop'
  }
];
