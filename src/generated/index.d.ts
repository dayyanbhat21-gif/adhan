import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Adhan_Key {
  id: UUIDString;
  __typename?: 'Adhan_Key';
}

export interface CreateAdhanData {
  adhan_insert: Adhan_Key;
}

export interface CreateAdhanVariables {
  title: string;
  reciterName: string;
  location: string;
  audioUrl: string;
  fileName: string;
  contentType: string;
  maqam?: string | null;
}

export interface ListAdhansData {
  adhans: ({
    id: UUIDString;
    title: string;
    reciterName: string;
    location: string;
    audioUrl: string;
    fileName: string;
    contentType: string;
    maqam?: string | null;
    createdAt: DateString;
  } & Adhan_Key)[];
}

interface CreateAdhanRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAdhanVariables): MutationRef<CreateAdhanData, CreateAdhanVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAdhanVariables): MutationRef<CreateAdhanData, CreateAdhanVariables>;
  operationName: string;
}
export const createAdhanRef: CreateAdhanRef;

export function createAdhan(vars: CreateAdhanVariables): MutationPromise<CreateAdhanData, CreateAdhanVariables>;
export function createAdhan(dc: DataConnect, vars: CreateAdhanVariables): MutationPromise<CreateAdhanData, CreateAdhanVariables>;

interface ListAdhansRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAdhansData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAdhansData, undefined>;
  operationName: string;
}
export const listAdhansRef: ListAdhansRef;

export function listAdhans(options?: ExecuteQueryOptions): QueryPromise<ListAdhansData, undefined>;
export function listAdhans(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAdhansData, undefined>;

