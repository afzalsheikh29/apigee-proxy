var responseHeaders = JSON.parse(context.getVariable('responseHeaders'));

context.setVariable('response.header.Content-Type', responseHeaders['Content-Type']);
context.setVariable('response.header.Content-Disposition', responseHeaders['Content-Disposition']);
context.setVariable('response.header.Content-Language', responseHeaders['Content-Language']);