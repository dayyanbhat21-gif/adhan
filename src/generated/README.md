# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `default`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListAdhans*](#listadhans)
- [**Mutations**](#mutations)
  - [*CreateAdhan*](#createadhan)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `default`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@firebasegen/default-connector` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@firebasegen/default-connector';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@firebasegen/default-connector';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListAdhans
You can execute the `ListAdhans` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [generated/index.d.ts](./index.d.ts):
```typescript
listAdhans(options?: ExecuteQueryOptions): QueryPromise<ListAdhansData, undefined>;

interface ListAdhansRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAdhansData, undefined>;
}
export const listAdhansRef: ListAdhansRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAdhans(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAdhansData, undefined>;

interface ListAdhansRef {
  ...
  (dc: DataConnect): QueryRef<ListAdhansData, undefined>;
}
export const listAdhansRef: ListAdhansRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAdhansRef:
```typescript
const name = listAdhansRef.operationName;
console.log(name);
```

### Variables
The `ListAdhans` query has no variables.
### Return Type
Recall that executing the `ListAdhans` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAdhansData`, which is defined in [generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListAdhans`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAdhans } from '@firebasegen/default-connector';


// Call the `listAdhans()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAdhans();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAdhans(dataConnect);

console.log(data.adhans);

// Or, you can use the `Promise` API.
listAdhans().then((response) => {
  const data = response.data;
  console.log(data.adhans);
});
```

### Using `ListAdhans`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAdhansRef } from '@firebasegen/default-connector';


// Call the `listAdhansRef()` function to get a reference to the query.
const ref = listAdhansRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAdhansRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.adhans);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.adhans);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateAdhan
You can execute the `CreateAdhan` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [generated/index.d.ts](./index.d.ts):
```typescript
createAdhan(vars: CreateAdhanVariables): MutationPromise<CreateAdhanData, CreateAdhanVariables>;

interface CreateAdhanRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAdhanVariables): MutationRef<CreateAdhanData, CreateAdhanVariables>;
}
export const createAdhanRef: CreateAdhanRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAdhan(dc: DataConnect, vars: CreateAdhanVariables): MutationPromise<CreateAdhanData, CreateAdhanVariables>;

interface CreateAdhanRef {
  ...
  (dc: DataConnect, vars: CreateAdhanVariables): MutationRef<CreateAdhanData, CreateAdhanVariables>;
}
export const createAdhanRef: CreateAdhanRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAdhanRef:
```typescript
const name = createAdhanRef.operationName;
console.log(name);
```

### Variables
The `CreateAdhan` mutation requires an argument of type `CreateAdhanVariables`, which is defined in [generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAdhanVariables {
  title: string;
  reciterName: string;
  location: string;
  audioUrl: string;
  fileName: string;
  contentType: string;
  maqam?: string | null;
}
```
### Return Type
Recall that executing the `CreateAdhan` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAdhanData`, which is defined in [generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAdhanData {
  adhan_insert: Adhan_Key;
}
```
### Using `CreateAdhan`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAdhan, CreateAdhanVariables } from '@firebasegen/default-connector';

// The `CreateAdhan` mutation requires an argument of type `CreateAdhanVariables`:
const createAdhanVars: CreateAdhanVariables = {
  title: ..., 
  reciterName: ..., 
  location: ..., 
  audioUrl: ..., 
  fileName: ..., 
  contentType: ..., 
  maqam: ..., // optional
};

// Call the `createAdhan()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAdhan(createAdhanVars);
// Variables can be defined inline as well.
const { data } = await createAdhan({ title: ..., reciterName: ..., location: ..., audioUrl: ..., fileName: ..., contentType: ..., maqam: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAdhan(dataConnect, createAdhanVars);

console.log(data.adhan_insert);

// Or, you can use the `Promise` API.
createAdhan(createAdhanVars).then((response) => {
  const data = response.data;
  console.log(data.adhan_insert);
});
```

### Using `CreateAdhan`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAdhanRef, CreateAdhanVariables } from '@firebasegen/default-connector';

// The `CreateAdhan` mutation requires an argument of type `CreateAdhanVariables`:
const createAdhanVars: CreateAdhanVariables = {
  title: ..., 
  reciterName: ..., 
  location: ..., 
  audioUrl: ..., 
  fileName: ..., 
  contentType: ..., 
  maqam: ..., // optional
};

// Call the `createAdhanRef()` function to get a reference to the mutation.
const ref = createAdhanRef(createAdhanVars);
// Variables can be defined inline as well.
const ref = createAdhanRef({ title: ..., reciterName: ..., location: ..., audioUrl: ..., fileName: ..., contentType: ..., maqam: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAdhanRef(dataConnect, createAdhanVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.adhan_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.adhan_insert);
});
```

