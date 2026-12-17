// ===== LEVEL 3 · ALL-PRO (Grade 3) =====
const skip=(n,k)=>Array.from({length:k},(_,i)=>n*(i+1)).join(', ');
const tbl=(n)=>`<div class="facts">${[1,2,3,4,5,6,7,8,9,10].map(k=>EQ(`${k} × ${n} = ${k*n}`)).join('')}</div>`;
const tf=(n)=>{const k=R(2,9),f=P([0,1]);return num(EQ(f?`${k} × ${n} = ${BL}`:`${n} × ${k} = ${BL}`),k*n,`Count by ${n}: ${skip(n,k)}. ${k} × ${n} = ${k*n}.`)};
const tmiss=(n)=>{const k=R(2,9);return num(EQ(`${n} × ${BL} = ${n*k}`),k,`Count by ${n} until you hit ${n*k}. That takes ${k} jumps. ${n} × ${k} = ${n*k}.`)};
U(3,'Multiplication','Dragons','#b3261e','#ffb000','Use touchdowns, field goals, and equal groups to learn your times tables.',[
{t:'What Is Multiplying?',tip:'How many groups? How many in each group?',cards:[
['Equal groups',p('4 bags with 3 footballs in each bag.')+groups(4,3)+p('We can add: 3 + 3 + 3 + 3 = 12')+p('Or multiply: '+EQ('4 × 3 = 12'))],
['Read the × sign',p(`${EQ('4 × 3')} means <b>4 groups of 3</b>.`)+p('The answer is called the <b>product</b>.')+key('A field goal is 3 points. 4 field goals is 4 × 3 = 12 points!')],
['Flip it',p('3 rows of 5 and 5 rows of 3 have the same total.')+arr(3,5)+p(EQ('3 × 5 = 15'))+p(EQ('5 × 3 = 15'))]],
g:[
()=>{const g=R(2,6),n=R(2,6);return num(`There are ${g} bags with ${n} in each bag. ${EQ(`${g} × ${n} = ${BL}`)}`,g*n,`${Array(g).fill(n).join(' + ')} = ${g*n}. So ${g} × ${n} = ${g*n}.`,{fig:groups(g,n)})},
()=>{const r=R(2,5),c=R(3,7);const ds=[`${r} + ${c}`,`${r+1} × ${c}`,`${r} × ${c+1}`];return mc('Which one matches the picture?',`${r} × ${c}`,ds,`There are ${r} rows of ${c}. That is ${r} × ${c} = ${r*c}.`,{fig:arr(r,c)})},
()=>{const g=R(3,5),n=R(6,9);return mc(`Which is the same as ${Array(g).fill(n).join(' + ')}?`,`${g} × ${n}`,[`${g} + ${n}`,`${n} × ${n}`,`${g+1} × ${n}`],`That is ${g} groups of ${n}. ${g} × ${n} = ${g*n}.`)},
()=>{const a=R(3,9);let b=R(2,9);if(a===b)b=a===9?8:b+1;return num(EQ(`${a} × ${b} = ${BL} × ${a}`),b,`You can flip the order. ${a} × ${b} = ${a*b} and ${b} × ${a} = ${a*b}.`)},
()=>{const k=R(2,6),[w,v]=P([['field goals',3],['touchdowns',6]]);return num(`A team scores ${k} ${w}. Each one is ${v} points. How many points is that?`,k*v,`${k} groups of ${v}. ${k} × ${v} = ${k*v}.`)},
]},
{t:'Times 2, 5, and 10',tip:'Skip count! Put up a finger for each jump.',cards:[
['Times 2 is a double',p('2 × 7 is the same as 7 + 7.')+p(EQ('2 × 7 = 14'))+arr(2,7)],
['Times 5',p('Count the yard lines: 5, 10, 15, 20, 25, 30.')+fl({a:0,b:50,step:5,lab:1})+p('6 jumps of 5 is 30. '+EQ('6 × 5 = 30'))+key('Every answer ends in 0 or 5.')],
['Times 10',p('4 first downs of 10 yards is 40 yards.')+fl({a:0,b:100,step:10,hops:[[0,10],[10,20],[20,30],[30,40]]})+p(EQ('4 × 10 = 40'))],
],g:[()=>tf(2),()=>tf(5),()=>tf(10),()=>tmiss(P([2,5,10])),
()=>{const n=P([2,5,10]),k=R(3,9);const [a]=two();return num(n===2?`${k} players each need 2 shoes. How many shoes is that?`:n===5?`${a} runs past ${k} lines. Each line is 5 yards more. How many yards is that?`:`The team gets ${k} first downs of exactly 10 yards. How many yards is that?`,k*n,`${k} × ${n} = ${k*n}.`)},
()=>{const k=R(2,9),n=P([5,10]);return mc(`Which number is in the “count by ${n}” pattern?`,k*n,n===5?[k*5+1,k*5+2,k*5-2]:[k*10+5,k*10-5,k*10+1],n===5?`Counting by 5, every number ends in 0 or 5. ${k*n} fits.`:`Counting by 10, every number ends in 0. ${k*n} fits.`)},
]},
{t:'Times 3, 4, and 6',tip:'Use a fact you know. Then double it or add one more group.',cards:[
['Times 3: field goals',p('Each field goal is 3 points: 3, 6, 9, 12, 15, 18.')+tbl(3)],
['Times 4: double, double',p('For 4 × 7, double 7 to get 14. Double again to get 28.')+p(EQ('4 × 7 = 28'))+tbl(4)],
['Times 6: touchdowns',p('Each touchdown is 6 points. 6 × 4 is double 3 × 4.')+p('3 × 4 = 12, and 12 + 12 = 24.')+p(EQ('6 × 4 = 24'))+tbl(6)]],
g:[()=>tf(3),()=>tf(4),()=>tf(6),()=>tmiss(P([3,4,6])),
()=>{const k=R(2,5),j=R(1,4);return num(`A team scores ${n_(k,'touchdown')} (6 points each) and ${n_(j,'field goal')} (3 points each). How many points?`,6*k+3*j,`${k} × 6 = ${6*k}. ${j} × 3 = ${3*j}. Then ${6*k} + ${3*j} = ${6*k+3*j}.`)},
()=>{const k=R(3,9);return mc(`To find 4 × ${k}, double ${k}. What do you do next?`,'Double it again',['Add 4','Add 2','Subtract 4'],`Double ${k} is ${2*k}. Double ${2*k} is ${4*k}. So 4 × ${k} = ${4*k}.`)},
]},
{t:'Times 7, 8, and 9',tip:'Break it into smaller facts you already know.',cards:[
['Times 7: touchdown plus the kick',p('6 points and 1 extra point make 7. Count by 7s: 7, 14, 21, 28, 35.')+tbl(7)],
['Break it apart',p('For 8 × 7, split the 7 into 5 and 2.')+p('8 × 5 = 40')+p('8 × 2 = 16')+p('40 + 16 = 56')+p(EQ('8 × 7 = 56'))],
['Times 9 trick',p('9 × 4 is one 4 less than 10 × 4.')+p('10 × 4 = 40. Then 40 − 4 = 36.')+p(EQ('9 × 4 = 36'))+key('The digits of 18, 27, 36, 45, and 54 all add up to 9!')]],
g:[()=>tf(7),()=>tf(8),()=>tf(9),()=>tmiss(P([7,8,9])),
()=>{const k=R(2,8);return num(`Each touchdown with the extra point is 7 points. A team gets ${k} of them. How many points?`,7*k,`${k} × 7 = ${7*k}.`)},
()=>{const a=P([7,8,9]),b=R(6,9);return num(`Break it apart. ${EQ(`${a} × 5 = ${a*5}`)} and ${EQ(`${a} × ${b-5} = ${a*(b-5)}`)}. So what is ${EQ(`${a} × ${b}`)}?`,a*b,`${a*5} + ${a*(b-5)} = ${a*b}.`)},
]}]);

U(3,'Division','Cobras','#4a7c1f','#14210b','Split things fairly and use times facts to divide.',[
{t:'Sharing Equally',tip:'Give one to each group. Keep going until they are gone.',cards:[
['Divide means share',p('12 footballs go into 3 bags. Each bag gets the same.')+groups(3,4)+p('Each bag gets 4. '+EQ('12 ÷ 3 = 4'))],
['Or make groups',p('You have 12 footballs. Put 4 in each bag. How many bags do you fill?')+p('12 − 4 − 4 − 4 = 0. That is 3 bags.')+p(EQ('12 ÷ 4 = 3'))],
['Read the ÷ sign',p(`${EQ('12 ÷ 3')} is “12 divided by 3.”`)+key('The answer to a division problem is called the quotient.')]],
g:[
()=>{const g=R(2,5),n=R(2,6);return num(`${g*n} footballs are shared by ${g} bags. ${EQ(`${g*n} ÷ ${g} = ${BL}`)}`,n,`Each bag gets ${n}. ${g*n} ÷ ${g} = ${n}.`,{fig:balls(g*n,0,0,g)})},
()=>{const g=R(2,5),n=R(2,6);return num(`${P(NM)} has ${g*n} cards and puts ${n} on each page. How many pages are filled?`,g,`How many groups of ${n} are in ${g*n}? ${g*n} ÷ ${n} = ${g}.`)},
()=>{const g=R(2,4),n=R(3,6);const ds=[`${g*n} × ${g}`,`${g*n} − ${g}`,`${n} ÷ ${g*n}`];return mc(`${g*n} players make ${g} equal teams. Which one finds how many are on each team?`,`${g*n} ÷ ${g}`,ds,`Sharing into equal teams means divide. ${g*n} ÷ ${g} = ${n}.`)},
()=>{const g=R(2,5),n=R(2,6);return num(EQ(`${g*n} ÷ ${g} = ${BL}`),n,`${g} × ${n} = ${g*n}, so ${g*n} ÷ ${g} = ${n}.`)},
()=>{const g=R(3,5),n=R(2,4);return mc(`${g*n} water bottles are shared by ${g} players. What does each player get?`,n,near(n,3,1),`${g*n} ÷ ${g} = ${n}.`)},
]},
{t:'Fact Families',tip:'Turn it into a times problem with a blank.',cards:[
['Multiply and divide are teammates',p('3, 5, and 15 make a family.')+arr(3,5)+`<div class="facts">${['3 × 5 = 15','5 × 3 = 15','15 ÷ 3 = 5','15 ÷ 5 = 3'].map(EQ).join('')}</div>`],
['Use times to divide',p('What is 42 ÷ 6? Think: 6 times what makes 42?')+p('6 × 7 = 42')+p(EQ('42 ÷ 6 = 7'))],
['Ones and zeros',p(EQ('8 ÷ 1 = 8')+' One bag gets them all.')+p(EQ('8 ÷ 8 = 1')+' Each bag gets one.')+p(EQ('0 ÷ 8 = 0')+' Nothing to share.')+key('You can never divide by 0.')]],
g:[
()=>{const a=R(3,9);let b=R(2,9);if(a===b)b=a===9?8:b+1;return mc(`Which fact is in the same family as ${a} × ${b} = ${a*b}?`,`${a*b} ÷ ${a} = ${b}`,[`${a*b} + ${a} = ${a*b+a}`,`${a} + ${b} = ${a+b}`,`${a*b} − ${b} = ${a*b-b}`],`The family uses ${a}, ${b}, and ${a*b}. ${a*b} ÷ ${a} = ${b}.`)},
()=>{const a=R(2,9),b=R(2,9);return num(`Think ${a} × ${BL} = ${a*b}. So ${EQ(`${a*b} ÷ ${a} = ${BL}`)}`,b,`${a} × ${b} = ${a*b}, so ${a*b} ÷ ${a} = ${b}.`)},
()=>{const a=R(3,9),k=P([0,1,2]);return num(EQ([`${a} ÷ 1 = ${BL}`,`${a} ÷ ${a} = ${BL}`,`0 ÷ ${a} = ${BL}`][k]),[a,1,0][k],[`One group gets all ${a}. ${a} ÷ 1 = ${a}.`,`Each group gets 1. ${a} ÷ ${a} = 1.`,`There is nothing to share. 0 ÷ ${a} = 0.`][k])},
()=>{const a=R(2,9),b=R(2,9);return num(EQ(`${a*b} ÷ ${BL} = ${b}`),a,`${a} × ${b} = ${a*b}, so ${a*b} ÷ ${a} = ${b}.`)},
()=>{const a=R(3,9),b=R(3,9),c=P([b,b,b+1,b-1]);return yn(`Is this true? ${EQ(`${a*b} ÷ ${a} = ${c}`)}`,c===b,`${a} × ${b} = ${a*b}, so ${a*b} ÷ ${a} = ${b}.`)},
]},
{t:'Division Facts',tip:'What times that number makes the big number?',cards:[
['Divide by 2, 5, and 10',p('Divide by 2 means cut in half. '+EQ('18 ÷ 2 = 9'))+p('Divide by 10: 60 yards is how many first downs of 10? '+EQ('60 ÷ 10 = 6'))],
['Points puzzles',p('A team has 21 points from touchdowns with extra points. Each is 7 points. How many did it score?')+p(EQ('21 ÷ 7 = 3'))],
['Skip count up to it',p('For 24 ÷ 4, count by 4s until you hit 24.')+p('4, 8, 12, 16, 20, 24')+p('That is 6 jumps. '+EQ('24 ÷ 4 = 6'))]],
g:[
...[[2,5,10],[3,4],[6,7],[8,9]].map(s=>()=>{const a=P(s),b=R(2,9);return num(EQ(`${a*b} ÷ ${a} = ${BL}`),b,`${a} × ${b} = ${a*b}, so ${a*b} ÷ ${a} = ${b}.`)}),
()=>{const b=R(2,9),[w,v]=P([['field goals. Each one is 3',3],['touchdowns. Each one is 6',6]]);return num(`A team has ${v*b} points, all from ${w} points. How many did it score?`,b,`${v*b} ÷ ${v} = ${b}.`)},
()=>{const b=R(2,9);return num(`The team moved ${b*10} yards. Each first down was 10 yards. How many first downs?`,b,`${b*10} ÷ 10 = ${b}.`)},
]},
{t:'Two-Step Stories',tip:'Find the hidden first step. Then do the next one.',cards:[
['Multiply or divide?',p('Know the groups and the size? <b>Multiply</b> to find the total.')+p('Know the total? <b>Divide</b> to find the groups or the size.')],
['Two plays in a row',p('A team scores 3 touchdowns at 6 points each. Then it kicks a 3-point field goal. How many points?')+p('Step 1: 3 × 6 = 18')+p('Step 2: 18 + 3 = 21')+p('<b>21 points</b>')],
['Check it',p('Read the story again. Does your answer make sense?')+key('If the team scored more, the answer should get bigger!')]],
g:[
()=>{const k=R(2,6),j=R(1,9);return num(`${P(NM)} buys ${k} packs of cards. Each pack has 5 cards. Then ${j} more ${j===1?'card is':'cards are'} found at home. How many cards in all?`,k*5+j,`${k} × 5 = ${k*5}. Then ${k*5} + ${j} = ${k*5+j}.`)},
()=>{const g=R(2,5),n=R(3,8),u=R(1,Math.min(9,g*n-1));return num(`There are ${g} coolers with ${n} drinks in each. The team drinks ${u}. How many drinks are left?`,g*n-u,`${g} × ${n} = ${g*n}. Then ${g*n} − ${u} = ${g*n-u}.`)},
()=>{const g=R(2,6),n=R(2,8),a=R(2,g*n-1);const b=g*n-a;return num(`There are ${a} red jerseys and ${b} blue jerseys. They go into ${g} equal stacks. How many are in each stack?`,n,`${a} + ${b} = ${g*n}. Then ${g*n} ÷ ${g} = ${n}.`)},
()=>{const g=R(3,9),n=R(3,9),m=P([0,1]);return mc(m?`${g} rows of seats have ${n} seats in each row. How do you find all the seats?`:`${g*n} seats are in ${g} equal rows. How do you find the seats in each row?`,m?`${g} × ${n}`:`${g*n} ÷ ${g}`,m?[`${g} + ${n}`,`${g*n} ÷ ${g}`,`${n} − ${g}`]:[`${g*n} × ${g}`,`${g*n} − ${g}`,`${g*n} + ${g}`],m?`Equal rows, find the total: multiply. ${g} × ${n} = ${g*n}.`:`Know the total, find each row: divide. ${g*n} ÷ ${g} = ${n}.`)},
()=>{const t=R(2,4),f=R(1,3);return num(`Home scores ${t} touchdowns with extra points, 7 points each. Away has ${f*3} points. How many points is Home ahead?`,t*7-f*3,`${t} × 7 = ${t*7}. Then ${t*7} − ${f*3} = ${t*7-f*3}.`)},
]}]);

const DW={2:'halves',3:'thirds',4:'fourths',6:'sixths',8:'eighths'},D1={2:'half',3:'third',4:'fourth',6:'sixth',8:'eighth'};
const FQ=[[1,2,2,4],[1,2,3,6],[1,2,4,8],[1,3,2,6],[2,3,4,6],[1,4,2,8],[3,4,6,8]];
U(3,'Fractions','Yetis','#2f7fb5','#f4fbff','Name parts of a whole, find them on the field, and compare them.',[
{t:'Parts of a Whole',tip:'Bottom: how many equal parts in all. Top: how many you have.',cards:[
['One part',p('Cut a whole into 4 equal parts. One part is <b>one fourth</b>.')+pie(1,4)+p(EQ(FR(1,4)))+key('One quarter of a game is 1/4 of the game!')],
['Top and bottom',p('The <b>bottom</b> number tells how many equal parts there are.')+p('The <b>top</b> number tells how many parts we are talking about.')+fbar(5,8)+p('5 of the 8 parts are colored. '+EQ(FR(5,8)))],
['The whole thing',p('If every part is colored, you have the whole. That is 1.')+fbar(6,6)+p(EQ(`${FR(6,6)} = 1`))]],
g:[
()=>{const d=P([2,3,4,6,8]),n=R(1,d-1);const ds=[[d-n,d],[n,d+1],[n+1,d],[n,d===2?3:d-1]].filter(([a,b])=>a*d!==n*b&&a<=b).map(([a,b])=>FR(a,b));return mc('What fraction is colored?',FR(n,d),ds.concat(d*d!==n*(n+d+1)?[FR(d,n+d+1)]:[]),`${n} of the ${d} equal parts ${n===1?'is':'are'} colored. That is ${FR(n,d)}.`,{fig:P([pie,fbar])(n,d)})},
()=>{const d=P([3,4,6,8]),n=R(2,d-1);return num(`${n} out of ${d} equal parts are colored. What is the bottom number of the fraction?`,d,`The bottom number is how many equal parts in all. That is ${d}.`,{fig:fbar(n,d)})},
()=>{const d=P([2,3,4,6,8]);return mc(`A pizza is cut into ${d} equal slices. You eat 1 slice. How much of the pizza did you eat?`,FR(1,d),[FR(1,d+1),FR(d,1),d===2?FR(1,4):FR(1,d-1)],`1 out of ${d} equal slices is ${FR(1,d)}.`)},
()=>{const d=P([3,4,6,8]);return num(`How many ${DW[d]} make one whole?`,d,`${FR(d,d)} = 1 whole. It takes ${d} ${DW[d]}.`,{fig:fbar(0,d)})},
()=>{const d=P([3,4,6,8]),n=R(1,d-1),w=(a,b)=>`${['','one','two','three','four','five','six','seven'][a]} ${a===1?D1[b]:DW[b]}`;const o=[3,4,6,8].filter(x=>x!==d);return mc(`How do you read ${FR(n,d)}?`,w(n,d),o.map(x=>w(Math.min(n,7),x)),`The bottom is ${d}, so the parts are ${DW[d]}. It is ${w(n,d)}.`)},
]},
{t:'Fractions on the Field',tip:'Count the spaces from 0 to 1. That is the bottom number.',cards:[
['From 0 to 1',p('Cut the space from 0 to 1 into 4 equal jumps. Each jump is one fourth.')+fline(4,1,{lab:1})+p('The ball is at '+EQ(FR(1,4))+'.')],
['Count the jumps',p('Three jumps of one fourth lands on three fourths.')+fline(4,3,{lab:1})],
['Past 1',p('You can keep going past 1. Five fourths is one more jump after four fourths.')+fline(4,5,{max:2,lab:1})+key('Four fourths is the same spot as 1.')]],
g:[
()=>{const d=P([2,3,4,6,8]),n=R(1,d-1);const ds=[[n,d+1],[d-n,d],[n+1,d],[n+1,d+1],[n,d+2]].filter(([a,b])=>a*d!==n*b&&a<b).map(([a,b])=>FR(a,b));return mc('Where is the ball?',FR(n,d),ds,`There are ${d} equal spaces from 0 to 1. The ball is ${n===1?'1 jump':n+' jumps'} from 0. That is ${FR(n,d)}.`,{fig:fline(d,n)})},
()=>{const d=P([2,3,4,6,8]),n=R(1,d-1);return {t:'mc',tap:true,q:`Tap ${FR(n,d)} on the field.`,a:String(n),ch:Array.from({length:d+1},(_,i)=>String(i)),show:FR(n,d),ex:`Each space is ${FR(1,d)}. Count ${n===1?'1 jump':n+' jumps'} from 0.`,fig:fline(d,null,{tap:1})}},
()=>{const d=P([2,3,4,6,8]);return num('How many equal spaces are there from 0 to 1?',d,`Count the spaces, not the lines. There are ${d}.`,{fig:fline(d)})},
()=>{const d=P([2,3,4,6]);return mc(`Which fraction is at the same spot as 1?`,FR(d,d),[FR(1,d),FR(d-1,d),FR(d+1,d)].filter(x=>x!==FR(d,d)),`${d} jumps of ${FR(1,d)} gets you to 1. So ${FR(d,d)} = 1.`,{fig:fline(d)})},
()=>{const d=P([2,3,4]),n=R(d+1,2*d-1);return mc('The ball went past 1. Where is it?',FR(n,d),[FR(n-d,d),FR(n-1,d),FR(d,n),FR(n,2*d)],`Each jump is ${FR(1,d)}. The ball is ${n} jumps from 0. That is ${FR(n,d)}.`,{fig:fline(d,n,{max:2})})},
]},
{t:'Equal Fractions',tip:'Do they cover the same amount? Line up the bars.',cards:[
['Same size, new name',p('One half and two fourths cover the same amount.')+fbar(1,2)+fbar(2,4)+p(EQ(`${FR(1,2)} = ${FR(2,4)}`))],
['Cut each part again',p('Start with two thirds. Cut every part in half. Now there are twice as many parts.')+fbar(2,3)+fbar(4,6)+p(EQ(`${FR(2,3)} = ${FR(4,6)}`))],
['Multiply top and bottom',p('Multiply the top <b>and</b> the bottom by the same number.')+p(EQ(`${FR(1,4)} = ${FR(2,8)}`))+key('Halftime! Two fourths of the game is one half of the game.')]],
g:[
()=>{const [a,b,c,d]=P(FQ);const all=FQ.flatMap(f=>[[f[0],f[1]],[f[2],f[3]]]).filter(([x,y])=>x*b!==a*y).map(([x,y])=>FR(x,y));return mc('Which fraction is equal to this one?',FR(c,d),all,`${FR(a,b)} and ${FR(c,d)} cover the same amount.`,{fig:fbar(a,b)})},
()=>{const [a,b,c,d]=P(FQ);return num(`What is the missing top number? ${EQ(`${FR(a,b)} = ${FR(BL,d)}`)}`,c,`${b} × ${d/b} = ${d}, so do the same on top: ${a} × ${d/b} = ${c}.`,{fig:fbar(a,b)+fbar(0,d)})},
()=>{const [a,b,c,d]=P(FQ),k=P([0,1]),c2=k?c:(c+1<d?c+1:c-1);return yn('Do these cover the same amount?',!!k,k?`Yes. ${FR(a,b)} = ${FR(c,d)}.`:`No. ${FR(a,b)} is equal to ${FR(c,d)}, not ${FR(c2,d)}.`,{fig:fbar(a,b)+fbar(c2,d)})},
()=>{const d=P([4,6,8]);return mc(`Which one is equal to ${FR(1,2)}?`,FR(d/2,d),[FR(1,d),FR(d/2-1,d),FR(d/2+1,d),FR(d-1,d)],`Half of ${d} is ${d/2}. So ${FR(d/2,d)} = ${FR(1,2)}.`)},
()=>{const w=R(2,6);return mc(`Which fraction is equal to ${w}?`,FR(w,1),[FR(1,w),FR(w,w),FR(w,w+1)],`${w} wholes is ${FR(w,1)}.`)},
]},
{t:'Compare Fractions',tip:'Picture the pizza. Which piece is bigger?',cards:[
['Same bottom',p('The parts are the same size. More parts means more.')+fbar(5,8)+fbar(3,8)+p(EQ(`${FR(5,8)} ${GT} ${FR(3,8)}`))],
['Same top',p('More cuts make <b>smaller</b> pieces. One fourth is bigger than one eighth.')+fbar(1,4)+fbar(1,8)+p(EQ(`${FR(1,4)} ${GT} ${FR(1,8)}`))],
['Play fair',p('You can only compare fractions of the <b>same size</b> whole.')+key('Half of a small pizza is not as much as half of a big pizza!')]],
g:[
()=>{const d=P([3,4,6,8]),[a,b]=SH(Array.from({length:d-1},(_,i)=>i+1)).slice(0,2);return mc(`Which sign goes in the blank? ${EQ(`${FR(a,d)} ${BL} ${FR(b,d)}`)}`,cmp(a,b),[GT,LT,'='],`The parts are the same size. ${a} parts ${a>b?'is more':'is less'} than ${n_(b,'part')}.`.replace('1 parts is','1 part is'),{keep:1,fig:fbar(a,d)+fbar(b,d)})},
()=>{const n=P([1,1,2]),[a,b]=SH([3,4,6,8]).slice(0,2);return mc(`Which is bigger?`,FR(n,Math.min(a,b)),[FR(n,a),FR(n,b)],`Fewer cuts make bigger pieces. ${FR(n,Math.min(a,b))} ${GT} ${FR(n,Math.max(a,b))}.`,{fig:fbar(n,a)+fbar(n,b)})},
()=>{const [a,b]=SH([2,3,4,6,8]).slice(0,2);return mc(`Two pizzas are the same size. One is cut into ${a} equal slices. One is cut into ${b} equal slices. Which has bigger slices?`,`the one cut into ${Math.min(a,b)}`,[`the one cut into ${a}`,`the one cut into ${b}`,'they are the same'],`Fewer slices means bigger slices. ${FR(1,Math.min(a,b))} ${GT} ${FR(1,Math.max(a,b))}.`)},
()=>{const d=P([4,6,8]),s=SH(Array.from({length:d-1},(_,i)=>i+1)).slice(0,3),b=P([0,1]),w=b?Math.max(...s):Math.min(...s);return mc(`Which is the ${b?'greatest':'least'}?`,FR(w,d),s.map(x=>FR(x,d)),`The bottoms match, so look at the tops. ${FR(w,d)} is the ${b?'greatest':'least'}.`)},
()=>{const d=P([4,6,8]),[a,b]=SH(Array.from({length:d-1},(_,i)=>i+1)).slice(0,2),[x,y]=two();return mc(`${x} ran ${FR(a,d)} of the field. ${y} ran ${FR(b,d)} of the same field. Who ran farther?`,a>b?x:y,[x,y,'They ran the same'],`${FR(Math.max(a,b),d)} ${GT} ${FR(Math.min(a,b),d)}.`,{keep:1})},
]}]);

U(3,'Measure the Field','Wizards','#3d3a8c','#ffd94f','Find area, perimeter, and time, and work with bigger numbers.',[
{t:'Area',tip:'Count the squares, or multiply the two sides.',cards:[
['How much space inside?',p('<b>Area</b> is how many squares cover a shape.')+grid(5,3)+p('Count them. There are 15 squares.')],
['Multiply the sides',p('3 rows with 5 in each row. That is a times problem!')+p(EQ('3 × 5 = 15'))+p('The area is <b>15 square units</b>.')+key('Area of a rectangle = length × width')],
['Split big shapes',p('Cut a tricky shape into two rectangles. Find each area. Then add.')+SV(190,124,`${[0,1,2,3,4].map(i=>[0,1].map(j=>`<rect x="${4+i*36}" y="${4+j*36}" width="36" height="36" class="sq"/>`).join('')).join('')}${[0,1].map(i=>`<rect x="${4+i*36}" y="76" width="36" height="36" class="sq s2"/>`).join('')}`,'an L shape made of squares',240)+p('5 × 2 = 10 and 2 × 1 = 2. Then 10 + 2 = <b>12</b>.')]],
g:[
()=>{const w=R(2,8),h=R(2,5);return num('How many squares cover this shape?',w*h,`${h} rows of ${w}. ${h} × ${w} = ${w*h}.`,{fig:grid(w,h)})},
()=>{const w=R(4,10),h=R(2,Math.min(w,7));return num('What is the area?',w*h,`${w} × ${h} = ${w*h}. The area is ${w*h} square feet.`,{fig:rect(w,h),post:'square feet'})},
()=>{const w=R(3,10),h=R(2,9);return num(`A rug is ${w} feet long and ${h} feet wide. What is its area?`,w*h,`${w} × ${h} = ${w*h}.`,{post:'square feet'})},
()=>{const h=R(2,6),w=R(h+1,9);return num(`A rectangle has an area of ${w*h} square feet. One side is ${h} feet. How long is the other side?`,w,`${w*h} ÷ ${h} = ${w}.`,{post:'feet'})},
()=>mc('Which job needs you to find the area?',P(['Cover a floor with carpet','Paint a whole wall','Lay new grass on a field']),['Put a fence around a yard','Measure how tall you are','Time a race'],'Area is the space inside a flat shape. You find it when you cover something.'),
]},
{t:'Perimeter',tip:'Walk all the way around. Add every side.',cards:[
['Around the edge',p('<b>Perimeter</b> is the distance all the way around.')+rect(6,4)+p('6 + 4 + 6 + 4 = 20. The perimeter is <b>20 feet</b>.')],
['Do not forget a side',p('A rectangle has 4 sides. Sides across from each other match.')+key('Only see two numbers? Each one is used twice!')],
['Area or perimeter?',p('<b>Perimeter</b>: run a lap around the field.')+p('<b>Area</b>: cover the field with grass.')+rect(5,3)+p('Perimeter: 5 + 3 + 5 + 3 = 16 feet')+p('Area: 5 × 3 = 15 square feet')]],
g:[
()=>{const w=R(4,12),h=R(2,w-1);return num('What is the perimeter?',2*(w+h),`${w} + ${h} + ${w} + ${h} = ${2*(w+h)} feet.`,{fig:rect(w,h),post:'feet'})},
()=>{const w=R(5,20),h=R(3,15);return num(`A garden is ${w} feet long and ${h} feet wide. How many feet of fence go all the way around?`,2*(w+h),`${w} + ${h} + ${w} + ${h} = ${2*(w+h)}.`,{post:'feet'})},
()=>{const s=R(3,10);return num(`A square has sides that are ${s} feet long. What is its perimeter?`,4*s,`A square has 4 equal sides. 4 × ${s} = ${4*s}.`,{post:'feet'})},
()=>{const a=R(3,9),b=R(3,9),c=R(Math.abs(a-b)+1,a+b-1);return num(`A triangle has sides of ${a}, ${b}, and ${c} inches. What is its perimeter?`,a+b+c,`${a} + ${b} + ${c} = ${a+b+c}.`,{post:'inches'})},
()=>{const [q,a]=P([['You run one lap around the field.','perimeter'],['You put tape around the edge of a poster.','perimeter'],['You cover the end zone with paint.','area'],['You cover a table with stickers.','area']]);return mc(`${q} Is that area or perimeter?`,a,['area','perimeter'],a==='area'?'You are covering the inside, so it is area.':'You are going around the edge, so it is perimeter.',{keep:1})},
]},
{t:'Game Clock',tip:'Hop to the next hour first. Then count the rest.',cards:[
['To the minute',p('Each tiny mark is 1 minute. Count by 5s, then by 1s.')+clock(2,23)+p('20 minutes and 3 more. It is <b>2:23</b>.')],
['How long did it last?',p('Practice starts at 3:40 and ends at 4:25.')+p('From 3:40 to 4:00 is 20 minutes.')+p('From 4:00 to 4:25 is 25 minutes.')+p('20 + 25 = <b>45 minutes</b>')],
['60 minutes in an hour',p('A pro game has 4 quarters. Each quarter is 15 minutes.')+p(EQ('15 + 15 + 15 + 15 = 60'))+key('That is 1 hour on the game clock. With all the stops, a real game takes about 3 hours!')]],
g:[
()=>{let h=R(1,12),m=R(1,59);if(m%5===0)m=m===55?56:m+2;return mc('What time is it?',tm(h,m),[tm(h%12+1,m),tm(h,(m+5)%60),tm(h,(m+30)%60),tm(h,(m+1)%60)],`The hour is ${h}. Count ${Math.floor(m/5)*5} by fives, then ${m%5} more. It is ${tm(h,m)}.`,{fig:clock(h,m,200)})},
()=>{const h=R(1,11),m=R(0,5)*5,d=R(2,(60-m)/5-1)*5;return num(`Practice starts at ${tm(h,m)} and ends at ${tm(h,m+d)}. How many minutes is that?`,d,`${m+d} − ${m} = ${d}.`,{post:'minutes'})},
()=>{const h=R(1,10),m=P([30,35,40,45,50]),e=P([5,10,15,20,25]),d=60-m+e;return num(`A show starts at ${tm(h,m)} and ends at ${tm(h+1,e)}. How many minutes is that?`,d,`${60-m} minutes to get to ${tm(h+1,0)}. Then ${e} more. ${60-m} + ${e} = ${d}.`,{post:'minutes'})},
()=>{const h=R(1,10),m=R(4,11)*5,d=P([15,20,30,45]),t=m+d,H=h+Math.floor(t/60),M_=t%60;return mc(`It is ${tm(h,m)}. The game starts in ${d} minutes. When does it start?`,tm(H,M_),[tm(H,(M_+10)%60),tm(H===h?h+1:h,M_),tm(h,Math.abs(m-d)),tm(H,(M_+5)%60)],t>=60?`${60-m} minutes gets you to ${tm(h+1,0)}. ${M_} more makes ${tm(H,M_)}.`:`${m} + ${d} = ${t}. It starts at ${tm(H,M_)}.`)},
()=>{const q=R(2,4);return num(`Each quarter is 15 minutes. How many minutes are in ${q} quarters?`,15*q,`${Array(q).fill(15).join(' + ')} = ${15*q}.`,{post:'minutes'})},
]},
{t:'Round and Add to 1,000',tip:'Which ten or hundred is closer? If it is in the middle, go up.',cards:[
['Round to the nearest ten',p('47 is between 40 and 50. It is closer to 50.')+fl({a:40,b:50,step:1,mark:47,lab:1})+p('So 47 rounds to <b>50</b>.')],
['Round to the nearest hundred',p('For 362, look at the tens. 362 is closer to 400 than 300.')+fl({a:300,b:400,step:10,lab:5,mark:362})+key('Right in the middle? Round up. 45 rounds to 50. 250 rounds to 300.')],
['Add and subtract big numbers',p('For 278 + 145, add each place and trade when you need to.')+p('200 + 100 = 300')+p('70 + 40 = 110')+p('8 + 5 = 13')+p('300 + 110 + 13 = <b>423</b>')]],
g:[
()=>{const n=R(1,9)*10+R(1,9),a=Math.floor(n/10)*10,r=Math.round(n/10)*10;return mc(`Round ${n} to the nearest ten.`,r,[a,a+10,a-10<0?a+20:a-10],`${n} is between ${a} and ${a+10}. ${n%10===5?'It is right in the middle, so round up.':`It is closer to ${r}.`}`,{fig:fl({a,b:a+10,step:1,mark:n,lab:5})})},
()=>{const n=R(1,8)*100+R(1,99),a=Math.floor(n/100)*100,r=Math.round(n/100)*100;return mc(`Round ${n} to the nearest hundred.`,r,[a,a+100,Math.round(n/10)*10===r?r+50:Math.round(n/10)*10],`${n} is between ${a} and ${a+100}. ${n%100===50?'It is right in the middle, so round up.':`It is closer to ${r}.`}`)},
()=>{const x=R(115,480),y=R(115,480);return num(EQ(`${x} + ${y} = ${BL}`),x+y,`${Math.floor(x/100)*100} + ${Math.floor(y/100)*100} = ${(Math.floor(x/100)+Math.floor(y/100))*100}. Then ${x%100} + ${y%100} = ${x%100+y%100}. In all, ${x+y}.`)},
()=>{const x=R(420,980),y=R(115,x-120);return num(EQ(`${x} − ${y} = ${BL}`),x-y,`Check by adding. ${x-y} + ${y} = ${x}.`)},
()=>{const n=R(2,9),k=R(2,9);return num(EQ(`${n} × ${k*10} = ${BL}`),n*k*10,`${n} × ${k} = ${n*k}. Then make it tens: ${n} × ${k*10} = ${n*k*10}.`)},
()=>{const x=R(210,480),y=R(130,420);return num(`${x} fans sit on one side. ${y} fans sit on the other side. How many fans in all?`,x+y,`${x} + ${y} = ${x+y}.`)},
]}]);
