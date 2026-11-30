export type AboutEntry = {
  key: string;
  category: string;
  group: string;
  label: string;
  content: string;
  iconKey: string;
  color: string;
  resourceUrl?: string;
  showResource?: boolean;
  order?: number;
};

export type NewAboutItem = Omit<AboutEntry, "category" | "group" | "order"> & {
  category: string;
  group: string;
};

export type AboutCategory = {
  id: string;
  label: string;
  groups: {
    id: string;
    label: string;
    items: AboutEntry[];
  }[];
};
