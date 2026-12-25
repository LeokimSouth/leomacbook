import json,sys
b=int(sys.argv[1]);rk=int(sys.argv[2]);o=[]
G={0:(1,4,6),300:(2,5,7),9999:(5,7,8)}[b]
for rd in (0,1,2):
  for d in (0,1,2): o.append([0,d,G[rd],24,None,rd,.5,(1,4,8)[rd],[0,1,1,2],.5,rd*3,None,None,None,rk,1,b])
print(json.dumps(o))
