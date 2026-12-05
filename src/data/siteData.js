import keychipHeroChipImg from '../assets/images/keychip-hero-chip.jpg';
import keychipChipletImg from '../assets/images/keychip-chiplet.jpg';
import keychipVerificationAutomationImg from '../assets/images/keychip-verification-automation.jpg';
import keychipIcTracesImg from '../assets/images/keychip-ic-traces.jpg';
import keychip3dCoreImg from '../assets/images/keychip-3d-core.jpg';

export const companyInfo = {
  name: 'Keychip Technologys',
  brandShort: 'Keychip Solutions',
  tagline: 'Semiconductor Engineering | VLSI Solutions | Technology Innovation',
  established: '19 October 2023',
  email: 'keychip.technologys@keychip.in',
  phone: '088853 07117',
  address:
    '#3-225 & 226, 3rd Floor, Cowork Valley, MMS Divya Diamonds Junction, Kavuri Hills Phase 2 Rd, Hyderabad, Telangana 500033',
  locations: ['Hyderabad', 'Bangalore', 'Noida'],
  linkedinUrl:
    'https://www.linkedin.com/in/keychip-solutions-2377b4382?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

export const navItems = [
  {
    id: 'who-we-are',
    label: 'Who we are',
    to: '/about',
    megaMenu: {
      headline: 'A trusted semiconductor engineering partner for next-generation chip development',
      description:
        'Keychip Technologys is a semiconductor engineering and technology services company focused on VLSI, ASIC, and SoC development support across Hyderabad, Bangalore, and Noida.',
      ctaLabel: 'About our business',
      ctaTo: '/about',
      columns: [
        {
          title: 'Company',
          links: [
            { label: 'About Keychip Technologys', to: '/about' },
            { label: 'Our Vision & Mission', to: '/about#vision' },
            { label: 'Our Business Approach', to: '/about#approach' },
            { label: 'Hyderabad | Bangalore | Noida', to: '/contact#locations' },
          ],
        },
        {
          title: 'Why Keychip',
          links: [
            { label: 'Talent Acquisition & Staffing', to: '/careers' },
            { label: 'Verification Automation', to: '/services#automation' },
            { label: 'Technical Insights', to: '/insights' },
          ],
        },
      ],
    },
  },
  {
    id: 'what-we-do',
    label: 'What we do',
    to: '/services',
    megaMenu: {
      headline: 'Engineering expertise to support end-to-end chip development',
      description:
        'Focused on Design Verification (DV), Physical Design (PD), RTL Design & Development, verification automation initiatives, and specialized VLSI talent solutions.',
      ctaLabel: 'View all capabilities',
      ctaTo: '/services',
      columns: [
        {
          title: 'Services & Capabilities',
          links: [
            { label: '1. Design Verification Services (DV)', to: '/services#dv' },
            { label: '2. Physical Design Services (PD)', to: '/services#pd' },
            { label: '3. RTL Design & Development', to: '/services#rtl' },
            { label: '4. Verification Automation Initiatives', to: '/services#automation' },
            { label: '5. Talent & Engineering Resource Solutions', to: '/services#talent' },
          ],
        },
        {
          title: 'Protocol & Domain Exposure',
          links: [
            { label: 'PCIe & High-Speed Interfaces', to: '/industries#semiconductors' },
            { label: 'AXI / AHB / APB Bus Fabrics', to: '/industries#soc' },
            { label: 'Ethernet, UART & SPI', to: '/industries#networking' },
            { label: 'ASIC & SoC Development', to: '/industries#asic' },
          ],
        },
      ],
    },
  },
  { id: 'industries', label: 'Industries', to: '/industries' },
  { id: 'insights', label: 'Insights', to: '/insights' },
  { id: 'careers', label: 'Talent & Careers', to: '/careers' },
];

export const heroData = {
  headline: 'Engineering the silicon that powers tomorrow',
  subheadline:
    'Semiconductor engineering and VLSI solutions focused on Design Verification (DV), Physical Design (PD), RTL Design, and verification automation initiatives.',
  ctaLabel: 'Explore capabilities',
  ctaTo: '/services',
  image: keychipHeroChipImg,
  sideCards: [
    {
      id: 'recognition',
      badge: 'Core Expertise — DV & PD',
      title:
        'IP-level, subsystem, and SoC verification with SystemVerilog/UVM alongside full RTL-to-GDSII physical implementation.',
      to: '/services',
      variant: 'primary',
    },
    {
      id: 'spotlight',
      badge: 'Verification Automation',
      title:
        'Exploring automated testbench-generation workflows, verification planning assistance, and test-scenario development.',
      to: '/services#automation',
      variant: 'pale',
    },
  ],
};

export const statsData = {
  lead: 'Keychip Technologys is a semiconductor engineering and technology services company focused on VLSI, ASIC and SoC development support. We help semiconductor and product-development organizations address engineering challenges through specialized services, skilled technical professionals, and practical technology solutions.',
  metrics: [
    { from: 2000, to: 2023, prefix: 'Est. ', suffix: '', label: 'Established 19 October 2023' },
    { from: 0, to: 5, prefix: '', suffix: ' Core', label: 'VLSI & Automation Services' },
    { from: 0, to: 7, prefix: '', suffix: '+', label: 'Protocols: PCIe, AXI, AHB, APB, Ethernet, UART, SPI' },
    { from: 0, to: 3, prefix: '', suffix: ' Hubs', label: 'Hyderabad | Bangalore | Noida' },
  ],
  ctaLabel: 'About our business',
  ctaTo: '/about',
};

export const solutionsStrip = [
  {
    id: 'dv',
    title: 'Design Verification (DV)',
    summary:
      'IP, subsystem & SoC verification using SystemVerilog, UVM, SVA assertions, functional coverage closure, and protocol verification.',
    image: keychipChipletImg,
    to: '/services#dv',
  },
  {
    id: 'pd',
    title: 'Physical Design (PD)',
    summary:
      'RTL-to-GDSII implementation support: floorplanning, power planning, placement, CTS, routing, STA timing, and sign-off.',
    image: keychip3dCoreImg,
    to: '/services#pd',
  },
  {
    id: 'rtl',
    title: 'RTL Design & Development',
    summary:
      'Verilog and SystemVerilog RTL development, IP integration, design optimization, functional debugging, and low-power design support.',
    image: keychipIcTracesImg,
    to: '/services#rtl',
  },
  {
    id: 'automation',
    title: 'Verification Automation',
    summary:
      'Automated testbench-generation workflows, verification planning assistance, and test-scenario automation to boost productivity.',
    image: keychipVerificationAutomationImg,
    to: '/services#automation',
  },
];

export const caseStudies = [
  {
    id: 'soc-uvm',
    industry: 'Design Verification (DV)',
    title: 'SoC & Subsystem UVM Verification with PCIe & AXI Protocol Closure',
    description:
      'Delivered SystemVerilog/UVM testbench architecture, SVA assertions, regression execution, and functional coverage closure for high-speed PCIe and AXI interconnects.',
    variant: 'primary',
    to: '/services#dv',
  },
  {
    id: 'rtl-gdsii',
    industry: 'Physical Design (PD)',
    title: 'RTL-to-GDSII Implementation, CTS & Static Timing Analysis Sign-off',
    description:
      'Executed floorplanning, power planning, clock tree synthesis, routing, and STA timing optimization to achieve clean physical verification sign-off.',
    variant: 'pale',
    to: '/services#pd',
  },
  {
    id: 'rtl-integration',
    industry: 'RTL Design & Development',
    title: 'Verilog & SystemVerilog IP Integration and Low-Power Optimization',
    description:
      'Supported complex IP integration, design debugging, functional analysis, and low-power RTL optimization aligned with customer tape-out milestones.',
    variant: 'navy',
    to: '/services#rtl',
  },
  {
    id: 'talent-deployment',
    industry: 'Talent & Resource Solutions',
    title: 'Dedicated VLSI Engineering Deployment Across Hyderabad, Bangalore & Noida',
    description:
      'Connected semiconductor product teams with vetted DV, PD, RTL, and protocol verification specialists for flexible project-based and resource engagement.',
    variant: 'pale',
    to: '/careers',
  },
];

export const insightsData = {
  featured: {
    badge: 'Our Vision',
    title:
      'To become a trusted semiconductor engineering partner, recognized for reliable delivery, technical capability, and innovation in next-generation chip development.',
    image: keychip3dCoreImg,
    to: '/about#vision',
  },
  topRight: {
    badge: 'Verification Automation Initiatives',
    title:
      'Improving verification productivity through automated testbench-generation workflows, planning assistance, and scenario automation.',
    to: '/services#automation',
  },
  bottomLeft: {
    badge: 'Protocol Expertise',
    title: 'PCIe, AXI, AHB, APB, Ethernet, UART & SPI verification exposure',
    to: '/services#dv',
  },
  bottomRight: {
    badge: 'Business Approach',
    title: 'Flexible project-based delivery & technical resource deployment',
    to: '/about#approach',
  },
};

export const partnersData = [
  { name: 'PCIe / AXI', category: 'High-Speed & Bus Protocols' },
  { name: 'AHB / APB', category: 'On-Chip AMBA Fabrics' },
  { name: 'Ethernet', category: 'Networking & MAC/PHY' },
  { name: 'UART / SPI', category: 'Peripheral Interfaces' },
  { name: 'SV / UVM / SVA', category: 'Verification Methodologies' },
];

export const thinkingCards = [
  {
    id: 't1',
    title:
      'Deliver quality-focused semiconductor engineering services while building dependable, long-term relationships with customers and technology partners.',
    author: 'Our Mission — Quality & Collaboration',
    to: '/about#vision',
  },
  {
    id: 't2',
    title:
      'Connect organizations with capable VLSI engineering talent and encourage automation and continuous improvement in verification workflows.',
    author: 'Our Mission — Talent & Automation',
    to: '/services#automation',
  },
];

export const footerColumns = [
  {
    title: 'Our Company',
    links: [
      { label: 'About Our Business', to: '/about' },
      { label: 'Vision & Mission', to: '/about#vision' },
      { label: 'Business Approach', to: '/about#approach' },
      { label: 'Why Keychip Technologys', to: '/about#why' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Design Verification (DV)', to: '/services#dv' },
      { label: 'Physical Design (PD)', to: '/services#pd' },
      { label: 'RTL Design & Development', to: '/services#rtl' },
      { label: 'Verification Automation', to: '/services#automation' },
      { label: 'Talent Solutions', to: '/services#talent' },
    ],
  },
  {
    title: 'Expertise',
    links: [
      { label: 'PCIe & AXI Verification', to: '/industries#semiconductors' },
      { label: 'AHB & APB Fabrics', to: '/industries#soc' },
      { label: 'Ethernet, UART & SPI', to: '/industries#networking' },
      { label: 'RTL-to-GDSII Flow', to: '/services#pd' },
    ],
  },
  {
    title: 'Talent & Careers',
    links: [
      { label: 'VLSI Talent Solutions', to: '/careers' },
      { label: 'Open Engineering Roles', to: '/careers#openings' },
      { label: 'Technical Leadership', to: '/careers' },
    ],
  },
  {
    title: 'Contact & Connect',
    links: [
      { label: '088853 07117', to: '/contact' },
      { label: 'keychip.technologys@keychip.in', to: '/contact' },
      { label: 'Hyderabad | Bangalore | Noida', to: '/contact#locations' },
      { label: 'Connect on LinkedIn', to: '/contact' },
    ],
  },
];
