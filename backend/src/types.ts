export type ProjectFilters = { query?: string; language?: string };
export type ReturnTypeListProjects = (filters: ProjectFilters) => Promise<unknown[]>;
