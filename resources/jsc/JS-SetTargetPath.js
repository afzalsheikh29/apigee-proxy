var proxyPathSuffix = context.getVariable('proxy.pathsuffix');
var oracleResourceIp = context.getVariable('oracle.resource.ip');
var bpmApiVersion = context.getVariable('bpm.api.version');
var targetBasePath = '';

if(proxyPathSuffix.startsWith('/tasks')){
    targetBasePath = '/bpm/api/' + bpmApiVersion;
} else if(proxyPathSuffix.startsWith('/workers') |  proxyPathSuffix == '/positions' ){
     targetBasePath = '/hcmRestApi/resources/' + oracleResourceIp;
} else if(proxyPathSuffix.startsWith('/hcmRestApi')){
    targetBasePath = ''; // The full path is already in the pathsuffix
}

context.setVariable('targetBasePath', targetBasePath);