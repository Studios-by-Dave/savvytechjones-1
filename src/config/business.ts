export const business = {
  name: "Savvy Tech Jones",
  owner: "Ryan Kristopher Jones",
  domain: "savvytechjones.com",
  siteUrl: "https://savvytechjones.com",
  phone: "",
  email: "",
  serviceArea: "",
  address: "",
  social: {
    linkedin: "",
    instagram: "",
    facebook: "",
    youtube: "",
  },
  formEndpoint: "",
  verifiedCredentials: [] as string[],
  electricalScopeNotes:
    "Power-related services are scoped per project. Electrical work depends on verified qualifications, applicable requirements, and project scope.",
} as const;

export type Business = typeof business;
export const hasContact = {
  phone: business.phone !== "",
  email: business.email !== "",
  address: business.address !== "",
  serviceArea: business.serviceArea !== "",
  formEndpoint: business.formEndpoint !== "",
};
