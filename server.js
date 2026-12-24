const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'dist'),port=process.env.PORT||3000;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css'};
http.createServer((req,res)=>{
  const url=req.url.split('?')[0];
  const file=path.join(root,url==='/'?'index.html':path.normalize(url));
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404);return res.end('Not found')}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
    res.end(data);
  });
}).listen(port,'0.0.0.0',()=>console.log('Site running on port '+port));
