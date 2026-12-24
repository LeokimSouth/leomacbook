const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
const html=fs.readFileSync('/home/user/leomacbook/game/nyang-fishing/index.html','utf8');const st=html.indexOf('<script>\n')+9,en=html.indexOf('</script>',st);
const src=html.slice(st,en);const ast=acorn.parse(src,{ecmaVersion:2022});const H=/[가-힣]/;const K=new Set();let EN=null;
walk.full(ast,n=>{if(n.type==='VariableDeclarator'&&n.id.name==='EN')EN=eval('('+src.slice(n.init.start,n.init.end)+')');
 if(n.type==='TaggedTemplateExpression'&&n.tag.name==='T')K.add(n.quasi.quasis.map(q=>q.value.cooked).join('{}'));
 if(n.type==='Literal'&&typeof n.value==='string'&&H.test(n.value))K.add(n.value)});
const L=[...K].filter(k=>H.test(k)&&!(k in EN));fs.writeFileSync('miss.txt',L.map((k,i)=>i+'\t'+JSON.stringify(k)).join('\n'));console.log(L.length);
