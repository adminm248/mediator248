export type Lang = 'ru' | 'kz';

export type DebtorResult = {
  debtor: string;
  date: string;
  officer: string;
  authority: string;
  travel_ban: string;
  details: Record<string, string>[];
};

export type LeadPayload = {
  iin?: string;
  fio?: string;
  phone?: string;
};
