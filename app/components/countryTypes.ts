export type Country = {
  isoCode: string;
  name: string;
  languages?: CountryLanguage[];
  region?: string;
  flags?: {
    png?: string;
    svg?: string;
  };
};

export type CountryLanguage = {
  name: string;
  iso639_1?: string;
  iso639_2?: string;
  nativeName?: string;
};

export type Holiday = {
  startDate: string;
  name: string;
};
