export interface PartnerInfo {
  name: string;
  address: string;
  representative: string;
}

export interface DeclarationData {
  id: string;
  declarationNumber: string;
  partner: PartnerInfo;
  partnerType: string; // Added field
  createdDate: string; // ISO string
  validFrom: string;
  validTo: string;
  signingDate: string;
  signingPlace: string;
}

export interface DeclarationRecord extends DeclarationData {
  timestamp: number;
}