export interface FamilyMember {
    name: string;
    birthDate: string;
    image: string;
    expanded?: boolean;
    children?: FamilyMember[];
  }
  