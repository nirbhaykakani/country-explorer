export type Country = {
  isoCode: string;
  name: string;
  languages?: CountryLanguage[];
  region?: string;
  capital?: string;
  population?: number;
  currencies?: CountryCurrency[];
  flags?: {
    png?: string;
    svg?: string;
  };
};

export type CountryCurrency = {
  code: string;
  name: string;
  symbol?: string;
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
