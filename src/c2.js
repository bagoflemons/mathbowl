// ===== LEVEL 2 · VARSITY (Grade 2) =====
U(2,'Numbers to 1,000','Sharks','#0f7f8c','#e9f7f7','Build big numbers with hundreds, tens, and ones.',[
{t:'Hundreds, Tens, Ones',tip:'Count the hundreds, then the tens, then the ones.',cards:[
['Ten tens make 100',p('A big square is <b>100</b>. A stick is <b>10</b>. A cube is <b>1</b>.')+blocks(1,2,4)+p('1 hundred, 2 tens, 4 ones is <b>124</b>.')],
['Where a digit sits matters',p('In <b>352</b>, each digit has its own job.')+`<div class="pv"><div><b>3</b><small>hundreds</small></div><div><b>5</b><small>tens</small></div><div><b>2</b><small>ones</small></div></div>`+p('The 3 is worth 300. The 5 is worth 50. The 2 is worth 2.')],
['Zero holds a spot',p('In <b>206</b> there are no extra tens. The zero holds the tens place.')+blocks(2,0,6)+key('Without the zero, 206 would turn into 26!')]],
g:[
()=>{const h=R(1,3),t=R(0,6),o=R(0,9);return num('What number do the blocks show?',h*100+t*10+o,`${n_(h,'hundred')}, ${n_(t,'ten')}, ${n_(o,'one')} is ${h*100+t*10+o}.`,{fig:blocks(h,t,o)})},
()=>{const [h,t,o]=SH([1,2,3,4,5,6,7,8,9]),n=h*100+t*10+o,k=P([0,1,2]);return mc(`In ${n}, what is the ${[h,t,o][k]} worth?`,[h*100,t*10,o][k],[[h*10,h,h*1000],[t*100,t,t*10+1],[o*10,o*100,o+1]][k],`The ${[h,t,o][k]} is in the ${['hundreds','tens','ones'][k]} place. It is worth ${[h*100,t*10,o][k]}.`)},
()=>{const h=R(1,9),t=R(0,9),o=R(0,9);return num(`${n_(h,'hundred')}, ${n_(t,'ten')}, and ${n_(o,'one')}. What number is it?`,h*100+t*10+o,`${h*100} + ${t*10} + ${o} = ${h*100+t*10+o}.`)},
()=>{const n=R(2,9);return mc(`How many tens make ${n*100}?`,n*10,[n,n*100,n+10],`10 tens make 100. So ${n*10} tens make ${n*100}.`)},
()=>{const n=R(101,999),k=P([0,1,2]);return mc(`Which digit is in the ${['hundreds','tens','ones'][k]} place in ${n}?`,String(n)[k],[0,1,2,3,4,5,6,7,8,9],`${n} has ${n_(+String(n)[0],'hundred')}, ${n_(+String(n)[1],'ten')}, and ${n_(+String(n)[2],'one')}.`)},
]},
{t:'Stretch a Number',tip:'Break the number into hundreds, tens, and ones.',cards:[
['Expanded form',p('You can stretch a number to see what each digit is worth.')+p(EQ('438 = 400 + 30 + 8'))+blocks(4,3,8)],
['Read it in words',p('<b>438</b> is “four hundred thirty-eight.”')+p('<b>605</b> is “six hundred five.”')+key('Say the hundreds. Then say the rest.')],
['Squish it back',p('500 + 20 + 7 squishes to <b>527</b>.')+p('500 + 7 squishes to <b>507</b>. No tens, so put a 0 there.')]],
g:[
()=>{const h=R(1,9),t=R(1,9),o=R(1,9);return num(EQ(`${h*100} + ${t*10} + ${o} = ${BL}`),h*100+t*10+o,`${h*100} + ${t*10} + ${o} = ${h*100+t*10+o}.`)},
()=>{const h=R(1,9),o=R(1,9),z=P([0,1]),b=z?o:o*10;return nmc(EQ(`${h*100} + ${b} = ${BL}`),h*100+b,`${h*100} + ${b} = ${h*100+b}.`,{ds:[h*100+(z?o*10:o),h*10+o,h*1000+o]})},
()=>{const h=R(1,9),t=R(1,9),o=R(1,9);return num(EQ(`${h*100+t*10+o} = ${h*100} + ${BL} + ${o}`),t*10,`The tens digit is ${t}, so it is worth ${t*10}.`)},
()=>{const W=['','one','two','three','four','five','six','seven','eight','nine'],T_=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];const h=R(1,9);let t=R(2,9),o=R(1,9);if(t===o)o=o===9?8:o+1;const n=h*100+t*10+o;return mc(`Which number is “${W[h]} hundred ${T_[t]}-${W[o]}”?`,n,[h*100+o*10+t,h*1000+t*10+o,h*100+t*10],`The words say ${h*100} and then ${t*10+o}. Together that is ${n}.`)},
()=>{const h=R(1,9);let t=R(1,9),o=R(1,9);if(t===o)o=o===9?8:o+1;return mc(`Which is the same as ${h*100+t*10+o}?`,`${h*100} + ${t*10} + ${o}`,[`${h*100} + ${o*10} + ${t}`,`${h} + ${t} + ${o}`,`${h*100} + ${t} + ${o}`],`${h*100} + ${t*10} + ${o} = ${h*100+t*10+o}.`)},
]},
{t:'Compare Big Numbers',tip:'Start with the hundreds. Then tens. Then ones.',cards:[
['Hundreds go first',p('Which crowd is bigger: 412 fans or 389 fans?')+p('4 hundreds beats 3 hundreds.')+p(EQ(`412 ${GT} 389`))],
['A tie? Move over',p('562 and 547 both have 5 hundreds. Check the tens. 6 tens beats 4 tens.')+p(EQ(`562 ${GT} 547`))],
['Remember the signs',p(`${GT} means <b>is greater than</b>.`)+p(`${LT} means <b>is less than</b>.`)+p('= means <b>is equal to</b>.')+key('The wide side faces the bigger number.')]],
g:[
()=>{const a=R(101,999);let b=P([R(101,999),Math.floor(a/100)*100+R(0,99),a]);return mc(`Which sign goes in the blank? ${EQ(`${a} ${BL} ${b}`)}`,cmp(a,b),[GT,LT,'='],`${a} ${wcmp(a,b)} ${b}.`,{keep:1})},
()=>{const h=R(1,9)*100,s=SH([R(10,39),R(40,69),R(70,99)]).map(x=>h+x),big=P([0,1]),w=big?Math.max(...s):Math.min(...s);return mc(`Which number is the ${big?'greatest':'least'}?`,w,s,`The hundreds match, so check the tens. ${w} is the ${big?'greatest':'least'}.`)},
()=>{const a=R(101,899),b=a+P([-100,-10,-1,1,10,100]);return yn(`Is this true? ${EQ(`${a} ${LT} ${b}`)}`,a<b,`${a} ${wcmp(a,b)} ${b}.`)},
()=>{const s=SH([R(120,290),R(310,490),R(510,690)]),o=s.slice().sort((x,y)=>x-y);return mc('Which list goes from least to greatest?',o.join(', '),[s,o.slice().reverse(),[o[1],o[0],o[2]],[o[0],o[2],o[1]]].map(x=>x.join(', ')),`Check the hundreds. ${o.join(', ')} goes up each time.`)},
()=>{const a=R(200,800),d=P([1,10,100]);const s=P([0,1]);return mc(`Saturday had ${s?a+d:a} fans. Sunday had ${s?a:a+d} fans. Which day had more?`,s?'Saturday':'Sunday',['Saturday','Sunday','They are the same'],`${a+d} is greater than ${a}.`,{keep:1})},
]},
{t:'Skip Count by 5, 10, 100',tip:'Find the jump. Then jump one more time.',cards:[
['Count by fives',p('Real fields have a line every 5 yards.')+fl({a:0,b:50,step:5,hops:[[10,15,'5'],[15,20,'5'],[20,25,'5']]})+p('5, 10, 15, 20, 25 …')],
['Count by tens from anywhere',p('Start at 37. Jump by 10: 37, 47, 57, 67.')+p('Only the tens change.')],
['Count by hundreds',p('240, 340, 440, 540. Only the hundreds change.')+key('10 more than 295 is 305. Nine tens plus one ten makes a new hundred!')]],
g:[
()=>{const s=P([5,10,100]),a=s===100?R(1,5)*100+P([0,20,50]):s===10?R(11,60):R(2,16)*5;return num(`What comes next? ${a}, ${a+s}, ${a+2*s}, ${BL}`,a+3*s,`Each jump is ${s}. ${a+2*s} + ${s} = ${a+3*s}.`)},
()=>{const s=P([5,10,100]),a=s===100?R(1,5)*100:s===10?R(2,50)*10:R(2,30)*5;return mc(`What is the jump? ${a}, ${a+s}, ${a+2*s}, ${a+3*s}`,`count by ${s}`,['count by 1','count by 2','count by 5','count by 10','count by 100'],`${a} + ${s} = ${a+s}, so each jump is ${s}.`)},
()=>{const a=R(110,880),s=P([10,100]);return num(`What is ${s} more than ${a}?`,a+s,`${a} + ${s} = ${a+s}.`)},
()=>{const a=R(210,980),s=P([10,100]);return num(`What is ${s} less than ${a}?`,a-s,`${a} − ${s} = ${a-s}.`)},
()=>{const a=R(0,4)*5,m=a+R(1,9)*5;return tap(`The lines go up by 5. Tap ${m}.`,m,`Count by fives from ${a} until you get to ${m}.`,{a,b:a+50,step:5,lab:10})},
]}]);

U(2,'Add and Subtract to 100','Owls','#6b3fa0','#f1c84b','Add and subtract two-digit numbers, and learn to trade a ten.',[
{t:'Add Tens, Add Ones',tip:'Add the tens. Add the ones. Put them together.',cards:[
['Split and add',p('For 34 + 25, split each number into tens and ones.')+p('Tens: 30 + 20 = 50')+p('Ones: 4 + 5 = 9')+p(EQ('34 + 25 = 59'))],
['See it with blocks',blocks(0,3,4)+blocks(0,2,5)+p('3 tens and 2 tens make 5 tens. 4 ones and 5 ones make 9 ones. That is 59.')],
['Jump on the field',p('Start at 34. Jump 20. Then hop 5.')+fl({a:30,b:60,step:5,lab:2,hops:[[34,54,'20'],[54,59,'5']],mark:34})]],
g:[
()=>{const a=R(1,5),b=R(1,8-a),c=R(1,7),d=R(1,9-c),x=a*10+c,y=b*10+d;return num(EQ(`${x} + ${y} = ${BL}`),x+y,`${a*10} + ${b*10} = ${(a+b)*10}. ${c} + ${d} = ${c+d}. So ${x} + ${y} = ${x+y}.`)},
()=>{const a=R(1,5),c=R(1,7),d=R(1,9-c),x=a*10+c;return num(EQ(`${x} + ${d} = ${BL}`),x+d,`Add the ones. ${c} + ${d} = ${c+d}. So ${x} + ${d} = ${x+d}.`,{fig:blocks(0,a,c)})},
()=>{const a=R(1,4),b=R(1,4),c=R(1,4),d=R(1,5),x=a*10+c,y=b*10+d;return num(`One bus has ${x} players. The other bus has ${y} players. How many players in all?`,x+y,`${x} + ${y} = ${x+y}.`)},
()=>{const a=R(2,6),c=R(1,8),b=R(1,9-a),x=a*10+c;return num(EQ(`${x} + ${b*10} = ${BL}`),x+b*10,`Only the tens change. ${x} + ${b*10} = ${x+b*10}.`)},
()=>{const a=R(2,5),b=R(1,4),c=R(1,4),d=R(1,5),x=a*10+c,y=b*10+d;return mc(`Which is the same as ${x} + ${y}?`,`${(a+b)*10} + ${c+d}`,[`${(a+b)*10} + ${c+d+1}`,`${(a+b+1)*10} + ${c+d}`,`${a+b} + ${c+d}`],`${a*10} + ${b*10} = ${(a+b)*10} and ${c} + ${d} = ${c+d}.`)},
]},
{t:'Make a New Ten',tip:'If you get 10 or more ones, trade them for a new ten.',cards:[
['Too many ones!',p('For 28 + 15, the ones are 8 + 5 = 13. That is more than 9.')+blocks(0,2,8)+blocks(0,1,5)+p('Trade 10 ones for 1 ten. Now there are 4 tens and 3 ones.')+p(EQ('28 + 15 = 43'))],
['Split and add again',p('20 + 10 = 30')+p('8 + 5 = 13')+p('30 + 13 = 43')+key('You can always split, add, and put it back together.')],
['Fill to the next ten',p('For 28 + 15, hop 2 to get to 30. Then add the 13 that is left.')+fl({a:25,b:45,step:5,hops:[[28,30,'2'],[30,43,'13']],mark:28})]],
g:[
()=>{const a=R(1,5),b=R(1,7-a),c=R(4,9),d=R(11-c,9),x=a*10+c,y=b*10+d;return num(EQ(`${x} + ${y} = ${BL}`),x+y,`${a*10} + ${b*10} = ${(a+b)*10}. ${c} + ${d} = ${c+d}. Then ${(a+b)*10} + ${c+d} = ${x+y}.`)},
()=>{const a=R(1,8),c=R(4,9),d=R(11-c,9),x=a*10+c;return num(EQ(`${x} + ${d} = ${BL}`),x+d,`${x} + ${10-c} = ${x+10-c}. Then ${d-(10-c)} more is ${x+d}.`)},
()=>{const a=R(1,4),c=R(5,9),b=R(1,4),d=R(11-c,9),x=a*10+c,y=b*10+d;return num(`The team runs for ${x} yards and passes for ${y} yards. How many yards in all?`,x+y,`${x} + ${y} = ${x+y}.`)},
()=>{const x=R(1,7)*10+R(1,9),y=R(1,2)*10+R(1,9),s=x%10+y%10;return yn(`Look at ${x} + ${y}. Do you need to make a new ten?`,s>=10,`${x%10} + ${y%10} = ${s}. ${s>=10?'That is 10 or more, so yes.':'That is less than 10, so no.'}`)},
()=>{const c=R(5,9),d=R(11-c,9),x=20+c,y=30+d;return mc(`${P(NM)} adds ${x} + ${y} and says ${50+c+d-10}. Is that right?`,`No, it is ${x+y}`,['Yes, it is right',`No, it is ${x+y+10}`],`The ones are ${c} + ${d} = ${c+d}. That makes a new ten, so ${x} + ${y} = ${x+y}.`)},
]},
{t:'Subtract Two-Digit Numbers',tip:'Take away the tens. Then take away the ones.',cards:[
['Tens, then ones',p('For 58 − 23, take away 20. Then take away 3.')+p('58 − 20 = 38')+p('38 − 3 = 35')+p(EQ('58 − 23 = 35'))],
['Hop back on the field',fl({a:30,b:60,step:5,lab:2,hops:[[58,38,'20'],[38,35,'3']],mark:58})+p('Back 20, then back 3. You land on 35.')],
['Check by adding',p('Is 58 − 23 = 35 right? Add back to check.')+p('35 + 23 = 58. Yes!')+key('Adding undoes subtracting.')]],
g:[
()=>{const a=R(4,9),b=R(1,a-1),c=R(3,9),d=R(1,c),x=a*10+c,y=b*10+d;return num(EQ(`${x} − ${y} = ${BL}`),x-y,`${x} − ${b*10} = ${x-b*10}. Then ${x-b*10} − ${d} = ${x-y}.`)},
()=>{const a=R(4,9),b=R(1,a-1),c=R(1,9),x=a*10+c;return num(EQ(`${x} − ${b*10} = ${BL}`),x-b*10,`Only the tens change. ${x} − ${b*10} = ${x-b*10}.`)},
()=>{const a=R(4,8),b=R(1,a-2),c=R(4,9),d=R(1,c-1),x=a*10+c,y=b*10+d;return num(`Home has ${x} points. Away has ${y} points. How many points is Home ahead?`,x-y,`Find the gap. ${x} − ${y} = ${x-y}.`)},
()=>{const a=R(4,8),b=R(1,a-1),c=R(3,9),d=R(1,c),x=a*10+c,y=b*10+d;return mc(`Which one checks ${x} − ${y} = ${x-y}?`,`${x-y} + ${y} = ${x}`,[`${x} + ${y} = ${x+y}`,`${x-y} + 1 = ${x-y+1}`,`${x} + 0 = ${x}`],`Add back what you took away. ${x-y} + ${y} = ${x}.`)},
()=>{const a=R(3,8),c=R(4,9),d=R(1,3),x=a*10+c;return num(EQ(`${x} − ${d} = ${BL}`),x-d,`${c} − ${d} = ${c-d}. So ${x} − ${d} = ${x-d}.`,{fig:blocks(0,a,c)})},
]},
{t:'Trade a Ten',tip:'Not enough ones? Trade one ten for 10 ones.',cards:[
['Not enough ones',p('For 42 − 17, you cannot take 7 ones from 2 ones.')+blocks(0,4,2)+p('Trade 1 ten for 10 ones. Now there are 3 tens and 12 ones.')+blocks(0,3,12)],
['Now take away',p('12 ones − 7 ones = 5 ones')+p('3 tens − 1 ten = 2 tens')+p(EQ('42 − 17 = 25'))],
['Or hop back',p('Hop back 10. Hop back 2 to land on a ten. Then hop back 5.')+fl({a:20,b:45,step:5,hops:[[42,32,'10'],[32,30,'2'],[30,25,'5']],mark:42})]],
g:[
()=>{const a=R(4,9),b=R(1,a-2),c=R(0,7),d=R(c+1,9),x=a*10+c,y=b*10+d;return num(EQ(`${x} − ${y} = ${BL}`),x-y,`${x} − ${b*10} = ${x-b*10}. Then ${x-b*10} − ${d} = ${x-y}.`)},
()=>{const a=R(3,9),c=R(0,6),d=R(c+1,9),x=a*10+c;return num(EQ(`${x} − ${d} = ${BL}`),x-d,`${c?`${x} − ${c} = ${a*10}. Then ${a*10} − ${d-c} = ${x-d}.`:`${d} back from ${x} is ${x-d}. ${x} − ${d} = ${x-d}.`}`)},
()=>{const a=R(4,8),b=R(1,a-2),c=R(0,5),d=R(c+1,9),x=a*10+c,y=b*10+d;return num(`${x} fans sit down. ${y} fans leave early. How many fans stay?`,x-y,`${x} − ${y} = ${x-y}.`)},
()=>{const x=R(4,9)*10+R(0,9),y=R(1,2)*10+R(1,9);return yn(`Look at ${x} − ${y}. Do you need to trade a ten?`,x%10<y%10,`${x%10<y%10?`You cannot take ${y%10} from ${x%10}, so yes, trade.`:`You can take ${y%10} from ${x%10}, so no trade.`}`)},
()=>{const a=R(3,8),c=R(0,6);return mc(`Trade 1 ten in ${a*10+c}. What do you have now?`,`${a-1} tens and ${10+c} ones`,[`${a} tens and ${10+c} ones`,`${a-1} tens and ${c} ones`,`${a+1} tens and ${c} ones`],`One ten turns into 10 ones. That makes ${a-1} tens and ${10+c} ones.`)},
]}]);

U(2,'Money, Time, and Length','Moose','#7a4a2b','#9fd3c7','Buy snacks, get to the game on time, and measure in inches, feet, and yards.',[
{t:'Counting Coins',tip:'Start with the biggest coin. Count up from there.',cards:[
['Meet the coins',coins([25,10,5,1])+p('A quarter is <b>25¢</b>. A dime is <b>10¢</b>. A nickel is <b>5¢</b>. A penny is <b>1¢</b>.')+key('A dime is the smallest coin, but it is worth more than a nickel!')],
['Biggest first',p('Count from the biggest coin to the smallest.')+coins([25,10,10,5,1])+p('25, 35, 45, 50, 51. That is <b>51¢</b>.')],
['Coins that make 100¢',p('4 quarters make 100¢. That is <b>$1.00</b>, one dollar.')+coins([25,25,25,25])+p('10 dimes make $1.00 too.')]],
g:[
()=>{const l=[];for(let i=R(0,3);i>0;i--)l.push(25);for(let i=R(l.length?0:1,3);i>0;i--)l.push(10);for(let i=R(0,2);i>0;i--)l.push(5);for(let i=R(0,3);i>0;i--)l.push(1);if(l.length<2)l.push(1,1);let s=0;const run=l.map(c=>s+=c);return num('How much money is this?',s,`Count up: ${run.join(', ')}. That is ${s}¢.`,{fig:coins(l),post:'¢'})},
()=>{const [n,v]=P([['quarter',25],['dime',10],['nickel',5],['penny',1]]);return mc(`How much is one ${n} worth?`,v+'¢',['25¢','10¢','5¢','1¢'],`A ${n} is worth ${v}¢.`)},
()=>{const c=P([5,10,25]),n=c===25?R(2,4):R(3,8);return num(`How much are ${n} ${{5:'nickels',10:'dimes',25:'quarters'}[c]} worth?`,n*c,`Count by ${c}, ${n} times. That is ${n*c}¢.`,{fig:coins(Array(n).fill(c)),post:'¢'})},
()=>{const [a,b]=P([[[25],[10,10]],[[10,10],[5,5,5]],[[25,5],[10,10,1,1]],[[10],[1,1,1,1,1]],[[25,25],[10,10,10,10]]]);return mc('Which group is worth more?',coins(a),[coins(b)],`Add them up. ${a.reduce((x,y)=>x+y)}¢ is more than ${b.reduce((x,y)=>x+y)}¢.`,{pic:1})},
()=>{const [q,a,e]=P([['How many quarters make one dollar?',4,'25, 50, 75, 100. That is 4 quarters.'],['How many dimes make one dollar?',10,'10 dimes make 100¢.'],['How many nickels make a dime?',2,'5¢ and 5¢ make 10¢. That is 2 nickels.'],['How many nickels make a quarter?',5,'5, 10, 15, 20, 25. That is 5 nickels.'],['How many pennies make a nickel?',5,'A nickel is 5¢, so 5 pennies.']]);return num(q,a,e)},
]},
{t:'Snack Stand Math',tip:'Buying two things? Add. Getting change? Subtract.',cards:[
['Buying two things',p('Popcorn is 45¢ and juice is 30¢.')+p(EQ('45¢ + 30¢ = 75¢'))],
['Getting change',p('You pay 50¢ for a 35¢ pretzel. Your change is what is left over.')+p(EQ('50¢ − 35¢ = 15¢'))],
['Dollars work the same way',p('A hat is $12. A flag is $7.')+p(EQ('$12 + $7 = $19'))+key('$ means dollars. ¢ means cents.')]],
g:[
()=>{const a=R(3,9)*5,b=R(2,9)*5,[x,y]=P([['Popcorn','juice'],['A pretzel','water'],['Nachos','gum']]);return num(`${x} ${x==='Nachos'?'cost':'costs'} ${a}¢ and ${y} costs ${b}¢. How much for both?`,a+b,`${a} + ${b} = ${a+b}, so ${a+b}¢.`,{post:'¢'})},
()=>{const a=R(3,9)*5,pay=a<25?P([25,50]):50;const pr=a>=50?45:a;return num(`A snack costs ${pr}¢. You pay ${pay<=pr?50:pay}¢. How much change do you get?`,(pay<=pr?50:pay)-pr,`${pay<=pr?50:pay} − ${pr} = ${(pay<=pr?50:pay)-pr}, so ${(pay<=pr?50:pay)-pr}¢.`,{post:'¢'})},
()=>{const a=R(8,35),b=R(5,25);return num(`A jersey costs $${a}. A hat costs $${b}. How much do they cost together?`,a+b,`${a} + ${b} = ${a+b}, so $${a+b}.`,{pre:'$'})},
()=>{const h=R(20,60),c=R(6,18);return num(`${P(NM)} has $${h} and buys a $${c} ticket. How much money is left?`,h-c,`${h} − ${c} = ${h-c}, so $${h-c}.`,{pre:'$'})},
()=>{const have=R(6,15)*5,c=have+P([-10,-5,0,5,10]);return yn(`You have ${have}¢. A drink costs ${c}¢. Can you buy it?`,have>=c,have>=c?`${have}¢ is enough for ${c}¢.`:`${have}¢ is less than ${c}¢.`)},
]},
{t:'Time to 5 Minutes',tip:'Short hand for the hour. Then count by 5s to the long hand.',cards:[
['Count by fives',p('The long hand moves 5 minutes for each number. Count by 5s from the 12.')+clock(4,20)+p('The long hand is on 4. Count 5, 10, 15, 20. It is <b>4:20</b>.')],
['The short hand creeps along',p('At 8:50, the short hand is almost on 9. But it has not passed 9 yet, so the hour is still <b>8</b>.')+clock(8,50)],
['a.m. and p.m.',p('<b>a.m.</b> is from midnight to noon. Breakfast is in the a.m.')+p('<b>p.m.</b> is from noon to midnight. Dinner is in the p.m.')+key('A Friday night game starts in the p.m.')]],
g:[
()=>{const h=R(1,12),m=R(1,11)*5;return mc('What time is it?',tm(h,m),[tm(h%12+1,m),tm(h,(m+30)%60),tm(h===1?12:h-1,m),tm(Math.max(1,m/5),h*5%60)],`The hour is ${h}. Count by 5s to the long hand: ${m} minutes. It is ${tm(h,m)}.`,{fig:clock(h,m)})},
()=>{const k=R(1,11);return num(`The long hand points to ${k}. How many minutes past the hour is it?`,k*5,`Count by 5s, ${n_(k,'time')}. That is ${k*5} minutes.`)},
()=>{const h=R(1,12),m=R(1,11)*5,m2=(m+15)%60===0?5:(m+15)%60;return mc(`Which clock shows ${tm(h,m)}?`,clock(h,m,110),[clock(h%12+1,m,110),clock(h,m2,110),clock((h+4)%12+1,(m+30)%60,110)],`Find the short hand at ${h} or just past it. The long hand is on ${m/5}.`,{pic:1})},
()=>{const [q,a]=P([['You eat breakfast.','a.m.'],['School starts in the morning.','a.m.'],['The sun comes up.','a.m.'],['You eat dinner.','p.m.'],['A night game kicks off.','p.m.'],['You get home from school.','p.m.']]);return mc(`${q} Is it a.m. or p.m.?`,a,['a.m.','p.m.'],a==='a.m.'?'That is in the morning, so it is a.m.':'That is after noon, so it is p.m.',{keep:1})},
()=>{const h=R(1,11),m=P([0,5,10,15,20,25]);return mc(`Warm-ups start at ${tm(h,m)}. They last 30 minutes. When do they end?`,tm(h,m+30),[tm(h+1,m),tm(h,m+15),tm(h+1,m+30)],`${m} + 30 = ${m+30}, so they end at ${tm(h,m+30)}.`)},
]},
{t:'Inches, Feet, Yards',tip:'12 inches make a foot. 3 feet make a yard.',cards:[
['Measure with a ruler',p('Line up the end with <b>0</b>. Read the number at the other end.')+ruler(5,7)+p('The pencil is <b>5 inches</b> long.')],
['Feet and yards',p('12 <b>inches</b> make 1 <b>foot</b>.')+p('3 <b>feet</b> make 1 <b>yard</b>.')+key('A football field is 100 yards long from goal line to goal line. A football is about 11 inches long.')],
['Pick the right tool',p('Use <b>inches</b> for small things, like a whistle.')+p('Use <b>feet</b> for bigger things, like a door.')+p('Use <b>yards</b> for long things, like a field.')]],
g:[
()=>{const n=R(2,8);return num('How many inches long is the pencil?',n,`It starts at 0 and ends at ${n}. It is ${n} inches long.`,{fig:ruler(n,9),post:'inches'})},
()=>{const a=R(6,12),b=R(2,a-1);return num(`A stick is ${a} inches long. A pen is ${b} inches long. How much longer is the stick?`,a-b,`${a} − ${b} = ${a-b}.`,{post:a-b===1?'inch':'inches'})},
()=>{const [q,a]=P([['a football field','yards'],['a mouthguard','inches'],['a whistle','inches'],['a trading card','inches'],['a run down the whole field','yards']]);return mc(`What would you use to measure ${q}?`,a,['inches','yards'],`${a==='inches'?'It is small, so inches fit best.':'It is very long, so yards fit best.'}`)},
()=>{const n=R(1,5);return num(`How many feet are in ${n_(n,'yard')}?`,3*n,`Each yard is 3 feet. Count by 3s: ${Array.from({length:n},(_,i)=>3*(i+1)).join(', ')}.`,{post:'feet'})},
()=>{const a=R(12,45),b=R(11,40);return num(`A player runs ${a} yards. Then the player runs ${b} more yards. How many yards in all?`,a+b,`${a} + ${b} = ${a+b}.`,{post:'yards'})},
]}]);

U(2,'Groups, Graphs, and Hundreds','Rockets','#d02f45','#e8e8f0','Get ready to multiply, read graphs, and add big numbers.',[
{t:'Even and Odd',tip:'Make pairs. Is one left over?',cards:[
['Everyone gets a partner',p('8 is <b>even</b>. Every football has a partner.')+arr(2,4)],
['One left over',p('7 is <b>odd</b>. One football has no partner.')+SV(180,72,[0,1,2,3].map(i=>ball(26+i*42,20)).join('')+[0,1,2].map(i=>ball(26+i*42,52)).join(''),'seven footballs in pairs',220)],
['The quick trick',p('Look at the ones digit.')+p('Even: <b>0, 2, 4, 6, 8</b>')+p('Odd: <b>1, 3, 5, 7, 9</b>')+key('Every even number is a double. 14 is 7 + 7.')]],
g:[
()=>{const n=R(3,60);return mc(`Is ${n} even or odd?`,n%2?'odd':'even',['even','odd'],`The ones digit is ${n%10}, so ${n} is ${n%2?'odd':'even'}.`,{keep:1})},
()=>{const n=R(5,14);return mc('Count the footballs. Is the number even or odd?',n%2?'odd':'even',['even','odd'],`There are ${n}. ${n%2?'One is left over, so it is odd.':'They all pair up, so it is even.'}`,{fig:balls(n),keep:1})},
()=>{const e=P([0,1]),a=R(5,40)*2+(e?0:1);const ds=[a+1,a+3,a-1].map(x=>x);return mc(`Which number is ${e?'even':'odd'}?`,a,ds,`${a} ends in ${a%10}, so it is ${e?'even':'odd'}.`)},
()=>{const a=R(3,10);return num(EQ(`${2*a} = ${a} + ${BL}`),a,`${a} + ${a} = ${2*a}. Even numbers are doubles.`)},
()=>{const n=R(7,21);return yn(`${n} players want to make pairs. Will everyone have a partner?`,n%2===0,n%2?`${n} is odd, so one player is left over.`:`${n} is even, so everyone has a partner.`)},
]},
{t:'Rows and Groups',tip:'Count one row. Then add it again for each row.',cards:[
['Equal rows',p('Here are 3 rows with 5 in each row.')+arr(3,5)+p('Add the rows: 5 + 5 + 5 = 15.')],
['Rows and columns',p('<b>Rows</b> go across. <b>Columns</b> go up and down.')+arr(2,4)+p('This has 2 rows and 4 columns.')],
['Equal groups',p('4 bags with 3 footballs in each bag.')+groups(4,3)+p('3 + 3 + 3 + 3 = 12')+key('Adding the same number again and again is how multiplying starts!')]],
g:[
()=>{const r=R(2,5),c=R(2,5);return num('How many footballs in all?',r*c,`There are ${r} rows of ${c}. ${Array(r).fill(c).join(' + ')} = ${r*c}.`,{fig:arr(r,c)})},
()=>{const r=R(2,5),c=R(2,5),k=P([0,1]);return num(`How many ${k?'footballs are in each row':'rows are there'}?`,k?c:r,k?`Count across. Each row has ${c}.`:`Rows go across. There are ${r} rows.`,{fig:arr(r,c)})},
()=>{const r=R(2,4);let c=R(2,5);if(r===c)c=c+1;const s=(n,v)=>Array(n).fill(v).join(' + ');return mc('Which one matches the picture?',s(r,c),[s(r,c+1),s(r+1,c),`${r} + ${c}`],`There are ${r} rows with ${c} in each. ${s(r,c)} = ${r*c}.`,{fig:arr(r,c)})},
()=>{const g=R(2,5),n=R(2,5);return num(`There are ${g} bags. Each bag has ${n} footballs. How many footballs in all?`,g*n,`${Array(g).fill(n).join(' + ')} = ${g*n}.`,{fig:groups(g,n)})},
()=>{const n=R(3,5),v=P([2,5,10]);return num(EQ(`${Array(n).fill(v).join(' + ')} = ${BL}`),n*v,`Count by ${v}, ${n} times. ${Array(n).fill(v).join(' + ')} = ${n*v}.`)},
]},
{t:'Read the Graph',tip:'Find the right bar. Then look across to the number.',cards:[
['Picture graphs',p('Each football stands for 1 catch. Count them.')+pict(['Ava','Max','Nia'],[4,2,5])+p('Nia has the most catches.')],
['Bar graphs',p('The top of the bar lines up with a number.')+bars(['Fri','Sat','Sun'],[3,6,4])+p('Saturday’s bar goes up to 6.')],
['Compare bars',p('How many more on Saturday than Friday?')+p(EQ('6 − 3 = 3'))+key('“How many more” means subtract. “How many in all” means add.')]],
g:[
()=>{const l=['Mon','Tue','Wed'],v=[R(2,9),R(2,9),R(2,9)],i=R(0,2);return num(`The graph shows touchdowns each day. How many on ${['Monday','Tuesday','Wednesday'][i]}?`,v[i],`The ${l[i]} bar goes up to ${v[i]}.`,{fig:bars(l,v)})},
()=>{const l=['Cats','Bears','Hawks'],v=SH([2,3,4,5,6,7,8]).slice(0,3),b=P([0,1]),w=l[v.indexOf(b?Math.max(...v):Math.min(...v))];return mc(`The graph shows wins. Which team has the ${b?'most':'fewest'}?`,w,l,`The ${w} bar is the ${b?'tallest':'shortest'}.`,{fig:bars(l,v),keep:1})},
()=>{const l=SH(NM).slice(0,3),v=SH([2,3,4,5,6]).slice(0,3),o=[0,1,2].sort((x,y)=>v[y]-v[x]);return num(`The graph shows catches. How many more does ${l[o[0]]} have than ${l[o[2]]}?`,v[o[0]]-v[o[2]],`${v[o[0]]} − ${v[o[2]]} = ${v[o[0]]-v[o[2]]}.`,{fig:pict(l,v)})},
()=>{const l=['Red','Blue','Gold'],v=[R(2,8),R(2,8),R(2,8)];return num('The graph shows favorite jersey colors. How many votes for Red and Blue together?',v[0]+v[1],`${v[0]} + ${v[1]} = ${v[0]+v[1]}.`,{fig:bars(l,v)})},
()=>{const l=SH(NM).slice(0,3),v=[R(1,5),R(1,5),R(1,5)];return num('The graph shows catches. How many catches in all?',v[0]+v[1]+v[2],`${v.join(' + ')} = ${v[0]+v[1]+v[2]}.`,{fig:pict(l,v)})},
]},
{t:'Add and Subtract Hundreds',tip:'Work on one place at a time: hundreds, tens, ones.',cards:[
['Hundreds are like ones',p('3 hundreds and 4 hundreds make 7 hundreds.')+p(EQ('300 + 400 = 700'))],
['Split into places',p('For 243 + 125, add each place.')+p('200 + 100 = 300')+p('40 + 20 = 60')+p('3 + 5 = 8')+p(EQ('243 + 125 = 368'))],
['Subtract each place',p('For 576 − 234:')+p('500 − 200 = 300')+p('70 − 30 = 40')+p('6 − 4 = 2')+p(EQ('576 − 234 = 342'))]],
g:[
()=>{const a=R(1,5),b=R(1,9-a);return num(EQ(`${a}00 + ${b}00 = ${BL}`),(a+b)*100,`${n_(a,'hundred')} and ${n_(b,'hundred')} make ${a+b} hundreds. ${a}00 + ${b}00 = ${a+b}00.`)},
()=>{const a=R(3,9),b=R(1,a-1);return num(EQ(`${a}00 − ${b}00 = ${BL}`),(a-b)*100,`${a}00 − ${b}00 = ${a-b}00.`)},
()=>{const a=R(1,4),b=R(1,5),c=R(1,5),d=R(1,4),e=R(1,4),f=R(1,4),x=a*100+b*10+c,y=d*100+e*10+f;return num(EQ(`${x} + ${y} = ${BL}`),x+y,`${a*100} + ${d*100} = ${(a+d)*100}. ${b*10} + ${e*10} = ${(b+e)*10}. ${c} + ${f} = ${c+f}. That makes ${x+y}.`)},
()=>{const a=R(5,9),b=R(4,9),c=R(4,9),d=R(1,4),e=R(1,3),f=R(1,4),x=a*100+b*10+c,y=d*100+e*10+f;return num(EQ(`${x} − ${y} = ${BL}`),x-y,`${a*100} − ${d*100} = ${(a-d)*100}. ${b*10} − ${e*10} = ${(b-e)*10}. ${c} − ${f} = ${c-f}. That makes ${x-y}.`)},
()=>{const a=R(1,5)*100+R(1,4)*10,b=R(1,3)*100+R(1,5)*10;return num(`${a} fans cheer for Home. ${b} fans cheer for Away. How many fans in all?`,a+b,`${a} + ${b} = ${a+b}.`)},
]}]);
