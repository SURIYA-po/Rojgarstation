export interface TypeCompanyDetail {
  id?: number;
  companyName?: string;
  companyAddress?: string;
  companyEmail?: string;
  companyDescription?: string;
  phoneNo?: string;
  filename?: string;
  userDetail?: TypeUserDetail;
}

export interface TypeUserDetail {
  id: number;
  fullName?: string;
  email?: string;
  phoneNo?: string;
  specialization?: string;
  username?: string;
  password?: string;
  userStatus?: UserStatus;
  registerDate?: Date;
  personRoleId?: number;
  personRole?: string;
  filename?: string;
  company?: boolean;
}

// Define UserStatus enum
export enum UserStatus {
  approved,
  unapproved,
  disabled,
}

export interface cascaderOption {
  value: string;
  label: string;
  children?: cascaderOption[];
}
