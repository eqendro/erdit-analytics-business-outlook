export type ServiceCategory = {
  id: string;
  label: string;
  shortDescription: string;
  services: { id: string; label: string }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "telecoms-connectivity",
    label: "Telecoms and connectivity",
    shortDescription: "Voice, mobile and connectivity solutions.",
    services: [
      { id: "mobile", label: "Mobile" },
      { id: "m2m", label: "M2M" },
      { id: "hosted-telephony", label: "Hosted telephony" },
      { id: "leased-lines", label: "Leased lines" },
      { id: "other-connectivity", label: "Other connectivity" },
      { id: "iot", label: "Internet of Things" },
    ],
  },
  {
    id: "it-licensing",
    label: "IT licensing",
    shortDescription: "Cloud and enterprise software licensing.",
    services: [
      { id: "microsoft-365", label: "Microsoft 365" },
      { id: "enterprise-applications", label: "Enterprise applications or ERP" },
      { id: "microsoft-fabric", label: "Microsoft Fabric or data capacity" },
      { id: "other-software-licensing", label: "Other software licensing" },
    ],
  },
  {
    id: "cloud-hosting",
    label: "Cloud and hosting",
    shortDescription: "Public, private and hybrid hosting environments.",
    services: [
      { id: "microsoft-azure", label: "Microsoft Azure" },
      { id: "aws", label: "Amazon Web Services" },
      { id: "google-cloud", label: "Google Cloud" },
      { id: "data-centre-colocation", label: "Third-party data-centre colocation" },
      { id: "owned-iaas", label: "Owned infrastructure or IaaS" },
      { id: "on-premises", label: "On-premises environments" },
    ],
  },
  {
    id: "it-managed-services",
    label: "IT managed services",
    shortDescription: "Ongoing infrastructure, tenant and support services.",
    services: [
      { id: "service-tenant-management", label: "Service and tenant management" },
      { id: "virtual-machines", label: "Virtual machines" },
      { id: "storage-backup", label: "Storage and backup" },
      { id: "network-monitoring", label: "Network monitoring" },
      { id: "firewall-security-monitoring", label: "Firewall and security monitoring" },
      { id: "database-monitoring", label: "Database monitoring" },
      { id: "managed-dedicated-servers", label: "Managed dedicated servers" },
      { id: "managed-private-cloud", label: "Managed private cloud" },
      { id: "managed-private-network", label: "Managed private network" },
      { id: "data-centre-infrastructure", label: "Data-centre infrastructure" },
    ],
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    shortDescription: "Managed and professional cyber services.",
    services: [
      { id: "mdr", label: "Managed detection and response" },
      { id: "penetration-testing", label: "Penetration testing or red teaming" },
      { id: "digital-forensics", label: "Digital forensics" },
      { id: "other-cybersecurity", label: "Other cybersecurity services" },
    ],
  },
  {
    id: "professional-services",
    label: "Professional services",
    shortDescription: "Transformation and technology advisory.",
    services: [
      { id: "digital-transformation", label: "Digital transformation" },
      { id: "ai-consultancy", label: "AI consultancy" },
      { id: "other-technology-consulting", label: "Other technology consulting" },
    ],
  },
];
