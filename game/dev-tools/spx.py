import json,sys
sp=int(sys.argv[1]);print(json.dumps([[sp,2,nj,30,rd,rd,.5,nb,[0,1,1,2],.5,rd*3,None,None,None,0,o] for rd,nj,nb in ((0,1,1),(1,4,4),(2,6,8)) for o in (0,1)]))
