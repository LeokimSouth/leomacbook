/* V760: dad's lines know what has happened: first meeting, coming back after a loss, a rematch on a harder difficulty */
function duelS60(){META.dadM=(META.dadM||0)+1;saveMeta();const won=!!Object.keys(META.dadR||{}).length,rule=T`<em>아빠의 규칙: ${DADRULE}. ${target().toLocaleString()}점을 넘기면 치즈의 승리예요!</em>`;
  if(META.dadM>1)return (won?T`아빠: "이번에는 ${RANKN[META.rank||0]} 물길이다. 나도 봐주지 않는다냥!"`:T('아빠: "또 왔구나! 포기할 줄 모르는 건 나를 꼭 닮았다냥."'))+'<br><br>'+rule;
  return T('여섯 조각의 해도를 따라간 바다 끝, 고래섬 앞에 주황 돛단배가 떠 있어요. 드디어 <em>아빠</em>예요!')+'<br><br>'+T('아빠: "여섯 조각을 정말 다 모아 왔구나! 내가 한 번도 못 이긴 녀석들인데."')+'<br><br>'+T('치즈: "아빠, 이제 집에 가요."<br>아빠: "좋다. 대신 낚시로 나를 이겨 봐라. 그러면 <em>집으로 돌아가마</em>."')+'<br><br>'+rule}
const dadEnd60=()=>T('마지막 물고기를 끌어올리자, 아빠가 껄껄 웃었어요.<br><br>"또 졌다! 이제는 네가 나보다 낫구나."');
