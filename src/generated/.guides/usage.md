# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createAdhan, listAdhans } from '@firebasegen/default-connector';


// Operation CreateAdhan:  For variables, look at type CreateAdhanVars in ../index.d.ts
const { data } = await CreateAdhan(dataConnect, createAdhanVars);

// Operation ListAdhans: 
const { data } = await ListAdhans(dataConnect);


```