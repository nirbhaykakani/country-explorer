export type Country = {
  isoCode: string;
  name?: { text: string }[];
  officialLanguages?: string[];
  region?: string;
};

export type Language = {
  isoCode: string;
  name?: { text: string }[];
};

export type Holiday = {
  startDate: string;
  name?: { text: string }[];
};
