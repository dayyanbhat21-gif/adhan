const { queryRef, executeQuery, validateArgsWithOptions, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'default',
  service: 'adhanly-48d2c-service',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createAdhanRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAdhan', inputVars);
}
createAdhanRef.operationName = 'CreateAdhan';
exports.createAdhanRef = createAdhanRef;

exports.createAdhan = function createAdhan(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createAdhanRef(dcInstance, inputVars));
}
;

const listAdhansRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAdhans');
}
listAdhansRef.operationName = 'ListAdhans';
exports.listAdhansRef = listAdhansRef;

exports.listAdhans = function listAdhans(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAdhansRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;
