/* Shared SiteOfCool API endpoint configuration. Keep the HTTPS Worker proxy here. */
(function(){
  'use strict';
  const workerUrl='https://solitary-math-e969.potapivan1999.workers.dev';
  const backendUrl='http://node.waifly.com:27490/api';
  window.SOC_API_URL=workerUrl+'/?url='+backendUrl;
})();