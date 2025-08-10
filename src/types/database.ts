export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export type QueryParams = any[];