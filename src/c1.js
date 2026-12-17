// ===== LEVEL 1 · ROOKIE (Grade 1) =====
U(1,'Add and Take Away','Bobcats','#e07a1f','#3a2415','Put footballs together, take some away, and learn the pairs that make 10.',[
{t:'Putting Together',tip:'Start with the bigger number. Then count up.',cards:[
['Add means put together',p('3 footballs and 2 more footballs make 5 footballs.')+balls(3,2)+p(EQ('3 + 2 = 5'))+p('Tap each football to count it!')],
['Start big and count up',p('To add 6 + 3, start at <b>6</b>. Then count up 3 more: 7, 8, 9.')+fl({a:0,b:10,step:1,hops:[[6,7],[7,8],[8,9]],mark:6})+p(EQ('6 + 3 = 9'))],
['Zero changes nothing',p('If you add <b>0</b>, nothing new comes. The number stays the same.')+balls(4)+p(EQ('4 + 0 = 4'))+key('You can add in any order. 2 + 5 and 5 + 2 both make 7.')]],
g:[
()=>{const a=R(2,6),b=R(1,4);return num('How many footballs are there in all?',a+b,`${a} and ${b} more make ${a+b}. ${a} + ${b} = ${a+b}.`,{fig:balls(a,b)})},
()=>{const a=R(2,7),b=R(1,10-a);return num(EQ(`${a} + ${b} = ${BL}`),a+b,`Start at ${Math.max(a,b)} and count up ${Math.min(a,b)}. ${a} + ${b} = ${a+b}.`,{fig:ten(a,b)})},
()=>{const a=R(2,6),b=R(1,4),n=P(NM);return num(`${n} has ${n_(a,'helmet')}. ${n} gets ${b} more. How many helmets now?`,a+b,`Getting more means add. ${a} + ${b} = ${a+b}.`)},
()=>{const a=R(1,9);return nmc(EQ(`${a} + 0 = ${BL}`),a,`Adding 0 changes nothing. ${a} + 0 = ${a}.`)},
()=>{const a=R(3,7),b=R(1,3);return tap(`The ball is on ${a}. It moves up ${b}. Tap where it lands.`,a+b,`Start at ${a} and hop ${b}. ${a} + ${b} = ${a+b}.`,{a:0,b:10,step:1,mark:a})},
]},
{t:'Taking Away',tip:'Start at the big number. Count back.',cards:[
['Subtract means take away',p('There are 7 footballs. Take away 2. Now 5 are left.')+balls(7,0,2)+p(EQ('7 − 2 = 5'))+p('The sign <b>−</b> means <b>minus</b>, or take away.')],
['Count back',p('To find 8 − 3, start at <b>8</b>. Count back 3: 7, 6, 5.')+fl({a:0,b:10,step:1,hops:[[8,7],[7,6],[6,5]],mark:8})+p(EQ('8 − 3 = 5'))],
['Take away all, or none',p('Take away everything and you have 0. Take away 0 and nothing changes.')+p(EQ('6 − 6 = 0'))+p(EQ('6 − 0 = 6'))]],
g:[
()=>{const a=R(4,10),b=R(1,a-1);return num('Some footballs are crossed out. How many are left?',a-b,`${a} take away ${b} leaves ${a-b}. ${a} − ${b} = ${a-b}.`,{fig:balls(a,0,b)})},
()=>{const a=R(4,10),b=R(1,4);return num(EQ(`${a} − ${b} = ${BL}`),a-b,`Start at ${a} and count back ${b}. ${a} − ${b} = ${a-b}.`,{fig:ten(a,0,b)})},
()=>{const a=R(5,10),b=R(1,4);return num(`${n_(a,'player')} are on the bench. ${b===1?'1 runs':b+' run'} onto the field. How many are still on the bench?`,a-b,`Some left, so take away. ${a} − ${b} = ${a-b}.`)},
()=>{const a=R(3,9),z=P([0,1]);return z?nmc(EQ(`${a} − ${a} = ${BL}`),0,`Take away all ${a} and none are left. ${a} − ${a} = 0.`,{ds:[a,1,a-1]}):nmc(EQ(`${a} − 0 = ${BL}`),a,`Take away 0 and nothing changes. ${a} − 0 = ${a}.`)},
()=>{const a=R(5,10),b=R(1,4);return tap(`The ball is on ${a}. It goes back ${b}. Tap where it lands.`,a-b,`Start at ${a} and hop back ${b}. ${a} − ${b} = ${a-b}.`,{a:0,b:10,step:1,mark:a})},
]},
{t:'Partners of 10',tip:'Think of a ten frame. How many boxes are empty?',cards:[
['A ten frame holds 10',p('This frame has 10 boxes. 7 are full and 3 are empty.')+ten(7)+p('So 7 and 3 are <b>partners of 10</b>.')+p(EQ('7 + 3 = 10'))],
['All the partners',`<div class="facts">${[[9,1],[8,2],[7,3],[6,4],[5,5]].map(([a,b])=>EQ(`${a} + ${b} = 10`)).join('')}</div>`+key('A team needs 10 yards for a first down. If it has 6 yards, it needs 4 more!')],
['See it on the field',p('The ball is on 8. It needs 2 more to get to 10.')+fl({a:0,b:10,step:1,hops:[[8,10,'2']],mark:8})]],
g:[
()=>{const a=R(1,9);return num('How many more footballs will fill the frame?',10-a,`${a} boxes are full, so ${10-a} ${10-a===1?'is':'are'} empty. ${a} + ${10-a} = 10.`,{fig:ten(a)})},
()=>{const a=R(1,9);return num(EQ(`${a} + ${BL} = 10`),10-a,`${a} + ${10-a} = 10.`)},
()=>{const a=R(1,9);return num(`The team has gone ${n_(a,'yard')}. It needs 10 yards for a first down. How many more yards?`,10-a,`${a} + ${10-a} = 10, so it needs ${10-a} more.`,{fig:fl({a:0,b:10,step:1,mark:a})})},
()=>{const a=R(2,8),ok=`${a} and ${10-a}`,w=[];for(let x=1;x<10;x++)for(const y of [x+1,9-x,11-x])if(y>0&&y<10&&x+y!==10)w.push(`${x} and ${y}`);return mc('Which pair makes 10?',ok,w,`${a} + ${10-a} = 10.`)},
()=>{const a=R(1,9);return num(EQ(`10 − ${a} = ${BL}`),10-a,`${a} and ${10-a} are partners of 10. 10 − ${a} = ${10-a}.`,{fig:ten(10,0,a)})},
]},
{t:'Missing Numbers',tip:'The two small parts make the whole.',cards:[
['Parts and whole',p('8 is the <b>whole</b>. 5 and 3 are the <b>parts</b>.')+bond(8,5,3)+p('5 + 3 = 8')+p('8 − 5 = 3')],
['Find the missing part',p('The whole is 9. One part is 6. Count up from 6 to 9: 7, 8, 9. That is 3.')+bond(9,6,'?')+p(EQ('6 + 3 = 9'))],
['Equals means the same',p('The sign <b>=</b> means both sides are the <b>same amount</b>.')+p(EQ('4 + 3 = 7')+' is true.')+p(EQ('5 = 2 + 3')+' is true too!')]],
g:[
()=>{const a=R(2,7),b=R(1,10-a);return num('What is the missing part?',b,`${a} + ${b} = ${a+b}, so the missing part is ${b}.`,{fig:bond(a+b,a,'?')})},
()=>{const a=R(2,7),b=R(1,10-a);return num(EQ(`${a} + ${BL} = ${a+b}`),b,`Count up from ${a} to ${a+b}. That is ${b}. ${a} + ${b} = ${a+b}.`)},
()=>{const a=R(1,5),b=R(1,4),c=P([a+b,a+b,a+b+1,a+b-1]);return yn(`Is this true? ${EQ(`${a} + ${b} = ${c}`)}`,c===a+b,`${a} + ${b} = ${a+b}.${c===a+b?' Both sides are the same.':` That is not ${c}.`}`)},
()=>{const a=R(2,7),b=R(1,10-a),[n]=two();return num(`${n} had ${n_(a,'football card')}. Now ${n} has ${a+b}. How many new cards did ${n} get?`,b,`${a} + ${b} = ${a+b}, so ${n} got ${b}.`)},
()=>{const a=R(5,9),b=R(1,4);return num(EQ(`${a} − ${BL} = ${a-b}`),b,`${a} − ${b} = ${a-b}.`,{fig:bond(a,a-b,'?')})},
]}]);

U(1,'Facts to 20','Comets','#1f6fd6','#ffd24a','Use doubles and tens to add and subtract bigger numbers fast.',[
{t:'Doubles',tip:'Find the double that is close. Then add 1 if you need it.',cards:[
['A double is the same number twice',p('4 and 4 is a double.')+arr(2,4)+p(EQ('4 + 4 = 8'))],
['Doubles to know',`<div class="facts">${[3,4,5,6,7,8,9,10].map(a=>EQ(`${a} + ${a} = ${2*a}`)).join('')}</div>`+key('Two touchdowns are 6 + 6. That is 12 points!')],
['Doubles plus 1',p('6 + 7 is almost 6 + 6.')+p('6 + 6 = 12. One more makes 13.')+p(EQ('6 + 7 = 13'))]],
g:[
()=>{const a=R(2,10);return num(EQ(`${a} + ${a} = ${BL}`),2*a,`Double ${a} is ${2*a}. ${a} + ${a} = ${2*a}.`)},
()=>{const a=R(3,9);return num(EQ(`${a} + ${a+1} = ${BL}`),2*a+1,`${a} + ${a} = ${2*a}. One more is ${2*a+1}.`)},
()=>{const a=R(3,8);return num('Two rows have the same number. How many footballs in all?',2*a,`${a} + ${a} = ${2*a}.`,{fig:arr(2,a)})},
()=>{const a=R(3,9);return mc(`Which double helps you solve ${a} + ${a+1}?`,`${a} + ${a}`,[`${a-1} + ${a-2}`,`${a} + ${a-2}`,`${a+2} + ${a}`],`${a} + ${a} = ${2*a}. Add 1 more to get ${2*a+1}.`)},
()=>{const a=R(3,10),[x,y]=two();return num(`${x} catches ${a} passes. ${y} catches ${a} passes too. How many catches in all?`,2*a,`${a} + ${a} = ${2*a}.`)},
]},
{t:'Make a Ten to Add',tip:'Fill up the 10 first. Then add what is left over.',cards:[
['Fill the frame first',p('8 + 5 looks hard. First, move 2 over to fill the ten.')+ten(8,5)+p('8 + 2 = 10')+p('10 + 3 = 13')+p(EQ('8 + 5 = 13'))],
['On the number line',p('For 9 + 4, hop 1 to get to 10. Then hop 3 more.')+fl({a:5,b:15,step:1,hops:[[9,10,'1'],[10,13,'3']],mark:9})+p(EQ('9 + 4 = 13'))],
['Ten and some more',p('Adding to 10 is easy. 10 and 6 is 16.')+ten(10,6)+key('10 + 4 = 14. 10 + 8 = 18. See the pattern?')]],
g:[
()=>{const a=R(7,9),b=R(3,9);return num(EQ(`${a} + ${b} = ${BL}`),a+b,`${a} + ${10-a} = 10. Then ${b-(10-a)} more. ${a} + ${b} = ${a+b}.`,{fig:ten(a,b)})},
()=>{const b=R(1,9);return num(EQ(`10 + ${b} = ${BL}`),10+b,`10 and ${b} more is ${10+b}. 10 + ${b} = ${10+b}.`)},
()=>{const a=R(7,9),b=R(3,8);return num(`The team scores ${a} points. Then it scores ${b} more. How many points now?`,a+b,`${a} + ${10-a} = 10. Then ${b-(10-a)} more makes ${a+b}.`)},
()=>{const a=P([8,9]),b=R(4,9);return nmc(`To add ${a} + ${b}, first make 10. How many do you move to the ${a}?`,10-a,`${a} + ${10-a} = 10, so move ${10-a}.`,{min:1,fig:ten(a,b)})},
()=>{const a=R(6,9),b=R(11-a,9);return num(EQ(`${b} + ${a} = ${BL}`),a+b,`${b} + ${a} = ${a+b}. You can flip it: ${a} + ${b} = ${a+b}.`)},
]},
{t:'Subtract to 20',tip:'Count back to 10. Then keep going.',cards:[
['Stop at 10',p('For 13 − 5, hop back 3 to land on 10. Then hop back 2 more.')+fl({a:5,b:15,step:1,hops:[[13,10,'3'],[10,8,'2']],mark:13})+p(EQ('13 − 5 = 8'))],
['Use adding to help',p('What is 12 − 9? Think: 9 and what makes 12?')+p('9 + 3 = 12')+p(EQ('12 − 9 = 3'))],
['Fact families',p('These facts go together like a team.')+bond(15,8,7)+`<div class="facts">${['8 + 7 = 15','7 + 8 = 15','15 − 7 = 8','15 − 8 = 7'].map(EQ).join('')}</div>`]],
g:[
()=>{const b=R(3,9),a=R(11,Math.min(18,b+9));return num(EQ(`${a} − ${b} = ${BL}`),a-b,`${b} + ${a-b} = ${a}, so ${a} − ${b} = ${a-b}.`)},
()=>{const b=R(2,5),a=R(11,14);return tap(`Find ${a} − ${b}. Tap where the ball lands.`,a-b,`Start at ${a} and hop back ${b}. ${a} − ${b} = ${a-b}.`,{a:5,b:15,step:1,mark:a})},
()=>{const a=R(12,18),b=R(a-9,9);return num(`There are ${a} players. ${b} go home. How many are still here?`,a-b,`Going home means take away. ${a} − ${b} = ${a-b}.`)},
()=>{const a=R(6,9),b=R(5,9)===a?4:R(4,9);const c=a===b?b-1:b;return mc(`Which fact is in the same family as ${a} + ${c} = ${a+c}?`,`${a+c} − ${a} = ${c}`,[`${a+c} − 1 = ${a+c-1}`,`${a+c} + ${a} = ${2*a+c}`,`${a} + ${a} = ${2*a}`],`The family uses ${a}, ${c}, and ${a+c}. So ${a+c} − ${a} = ${c}.`)},
()=>{const a=R(6,9),b=R(4,9);return num(EQ(`${a} + ${BL} = ${a+b}`),b,`${a} + ${b} = ${a+b}.`,{fig:bond(a+b,a,'?')})},
]},
{t:'Story Problems',tip:'Is it getting bigger, or smaller? Draw it if you can.',cards:[
['Adding three numbers',p('Look for a pair that makes 10 first!')+p(EQ('6 + 5 + 4'))+p('6 + 4 = 10. Then 10 + 5 = 15.')],
['How many more?',p('Maya has 9 points. Leo has 6 points. How many more does Maya have?')+lens([['Maya',9],['Leo',6]])+p('Find the gap. 9 − 6 = 3. Maya has <b>3 more</b>.')],
['Plan your play',p('<b>1.</b> What do I know?')+p('<b>2.</b> What do I need to find?')+p('<b>3.</b> Do I add or subtract?')+key('Read the story one more time before you pick.')]],
g:[
()=>{const a=R(2,8),b=R(2,8),[x,y,z]=SH([a,10-a,b]);return num(EQ(`${x} + ${y} + ${z} = ${BL}`),10+b,`${a} + ${10-a} = 10. Then 10 + ${b} = ${10+b}.`)},
()=>{const b=R(2,8),d=R(2,6),a=b+d,[x,y]=two();return num(`${x} kicks ${a} balls. ${y} kicks ${b} balls. How many more does ${x} kick?`,d,`Find the gap. ${a} − ${b} = ${d}.`,{fig:lens([[x,a],[y,b]])})},
()=>{const b=R(2,8),d=R(2,6),a=b+d,[x,y]=two();return num(`${x} has ${n_(b,'sticker')}. ${y} has ${d} more than ${x}. How many stickers does ${y} have?`,a,`${y} has more, so add. ${b} + ${d} = ${a}.`)},
()=>{const a=R(6,12),b=R(2,5),add=P([0,1]);return mc(add?`${a} fans are in the stands. ${b} more fans come. Which one finds how many fans there are now?`:`${a} fans are in the stands. ${b} fans leave. Which one finds how many are left?`,add?`${a} + ${b}`:`${a} − ${b}`,[`${a} + ${b}`,`${a} − ${b}`,`${a} + ${a}`],add?`More come, so add. ${a} + ${b} = ${a+b}.`:`Some leave, so subtract. ${a} − ${b} = ${a-b}.`)},
()=>{const a=R(3,7),b=R(3,6),c=R(2,5);return num(`We have ${a} red, ${b} blue, and ${c} green jerseys. How many jerseys in all?`,a+b+c,`${a} + ${b} = ${a+b}. Then ${a+b} + ${c} = ${a+b+c}.`)},
]}]);

U(1,'Numbers to 120','Rhinos','#59636e','#e94f37','Count up the field, build numbers with tens and ones, and compare scores.',[
{t:'Count to 120',tip:'Say the numbers out loud. What comes next?',cards:[
['Keep on counting',p('After 99 comes <b>100</b>. Then 101, 102, 103 …')+fl({a:95,b:105,step:1,mark:100})],
['Count by tens',p('Field lines are numbered by tens. Our math field goes all the way up.')+fl({a:0,b:120,step:10})+key('On a real field, the numbers go up to 50. Then they count back down!')],
['Before and after',p('What comes after 69? <b>70</b>.')+p('What comes before 80? <b>79</b>.')+fl({a:65,b:75,step:1,mark:70})]],
g:[
()=>{const a=P([R(20,98),R(99,119),29,59,79,99,109]);return num(`What number comes right after ${a}?`,a+1,`Count: ${a}, ${a+1}.`)},
()=>{const a=P([R(21,99),R(100,120),30,60,80,100,110]);return num(`What number comes right before ${a}?`,a-1,`${a-1} comes just before ${a}.`)},
()=>{const s=R(2,10)*10+R(-5,5),a=Math.min(110,s),m=a+R(2,8);return num('What number is hiding under the question mark?',m,`Count from ${a}. The hidden number is ${m}.`,{fig:fl({a,b:a+10,step:1,hide:[m]})})},
()=>{const a=R(1,9)*10;return nmc(`Count by tens: ${a}, ${a+10}, ${a+20}, ${BL}`,a+30,`Each number is 10 more. ${a+20} + 10 = ${a+30}.`,{ds:[a+21,a+40,a+25]})},
()=>{const a=R(0,10)*10,m=a+R(1,9);return tap(`Tap ${m} on the field.`,m,`Start at ${a} and count up to ${m}.`,{a,b:a+10,step:1,lab:5})},
]},
{t:'Tens and Ones',tip:'Count the tall tens first. Then the little ones.',cards:[
['Ten ones make one ten',p('A tall stick is <b>10</b>. A little cube is <b>1</b>.')+blocks(0,1,3)+p('1 ten and 3 ones is <b>13</b>.')],
['Read the blocks',p('Here are 3 tens and 4 ones. Count 10, 20, 30. Then 31, 32, 33, 34.')+blocks(0,3,4)+p('The number is <b>34</b>.')],
['Each digit has a job',p('In <b>52</b>, the 5 means 5 tens. The 2 means 2 ones.')+p(EQ('52 = 50 + 2'))+key('25 and 52 use the same digits, but they are not the same number!')]],
g:[
()=>{const t=R(1,8),o=R(1,9);return num('What number do the blocks show?',t*10+o,`${n_(t,'ten')} and ${n_(o,'one')} is ${t*10+o}.`,{fig:blocks(0,t,o)})},
()=>{const t=R(1,9),o=R(0,9);return num(`${n_(t,'ten')} and ${n_(o,'one')}. What number is it?`,t*10+o,`${t*10} + ${o} = ${t*10+o}.`)},
()=>{const t=R(2,9),o=R(1,9);return nmc(`How many tens are in ${t*10+o}?`,t,`${t*10+o} has ${t} tens and ${n_(o,'one')}.`,{ds:[o,t+1,t-1,10].filter(x=>x!==t)})},
()=>{const t=R(2,9),o=R(1,9);return num(EQ(`${t*10} + ${o} = ${BL}`),t*10+o,`${t*10} + ${o} = ${t*10+o}.`)},
()=>{let t=R(2,9),o=R(1,9);if(t===o)o=o===9?8:o+1;return mc(`Which is the same as ${t*10+o}?`,`${t} tens and ${n_(o,'one')}`,[`${o} ${o===1?'ten':'tens'} and ${t} ones`,`${t} ones and ${o} ones`,`${t+1} tens and ${n_(o,'one')}`],`The first digit is tens and the last digit is ones. ${t*10+o} is ${t} tens and ${n_(o,'one')}.`)},
]},
{t:'Compare Numbers',tip:'Look at the tens first. If they match, look at the ones.',cards:[
['Who has more?',p('Home has 42 points. Away has 37.')+p('4 tens is more than 3 tens. So <b>42 is greater</b>.')+blocks(0,4,2)+blocks(0,3,7)],
['The signs',p(`${EQ(`42 ${GT} 37`)} 42 is greater than 37.`)+p(`${EQ(`37 ${LT} 42`)} 37 is less than 42.`)+key('The open, wide side always faces the bigger number.')],
['Same tens? Check the ones',p('56 and 53 both have 5 tens.')+p('6 ones is more than 3 ones.')+p(EQ(`56 ${GT} 53`))]],
g:[
()=>{const a=R(11,99);let b=P([R(11,99),Math.floor(a/10)*10+R(0,9)]);if(a===b)b=a===99?98:a+1;return mc(`Which sign goes in the blank? ${EQ(`${a} ${BL} ${b}`)}`,cmp(a,b),[GT,LT,'='],`${a} ${wcmp(a,b)} ${b}.`,{keep:1})},
()=>{const a=R(20,80),o=SH([a,a+R(1,9),a+R(10,19)]);const w=Math.max(...o);return mc('Which team has the most points?',w,o,`${w} is the greatest. Check the tens first.`)},
()=>{const t=R(2,8),s=SH([0,1,2,3,4,5,6,7,8,9]).slice(0,3).map(x=>t*10+x),w=Math.min(...s);return mc('Which number is the least?',w,s,`They all have ${t} tens, so look at the ones. ${w} is the least.`)},
()=>{const a=R(20,90),b=a+P([-11,-10,-1,1,10,9]);return yn(`Is this true? ${EQ(`${a} ${GT} ${b}`)}`,a>b,`${a} ${wcmp(a,b)} ${b}.`)},
()=>{let t=R(1,9),o=R(1,9);if(t===o)o=t===9?8:t+1;const a=t*10+o,b=o*10+t;return mc(`Home has ${a} points. Away has ${b} points. Who is winning?`,a>b?'Home':'Away',['Home','Away','It is a tie'],`${Math.max(a,b)} is greater than ${Math.min(a,b)}.`,{keep:1})},
]},
{t:'Ten More, Ten Less',tip:'Only the tens change. The ones stay the same.',cards:[
['Jump by 10',p('A first down is 10 yards. Start at 34 and go 10 more. Now you are at 44.')+fl({a:0,b:100,step:10,hops:[[34,44,'10']],mark:34})+p(EQ('34 + 10 = 44'))],
['Watch the tens digit',p('34, 44, 54, 64. The 4 ones never change!')+blocks(0,3,4)+p('10 more adds one tall stick. 10 less takes one away.')],
['Add groups of ten',p('30 + 20 is 3 tens and 2 tens. That is 5 tens.')+p(EQ('30 + 20 = 50'))+p('And 80 − 30 is 8 tens take away 3 tens.')+p(EQ('80 − 30 = 50'))]],
g:[
()=>{const a=R(11,89);return num(`What is 10 more than ${a}?`,a+10,`Add one ten. ${a} + 10 = ${a+10}.`)},
()=>{const a=R(21,99);return num(`What is 10 less than ${a}?`,a-10,`Take away one ten. ${a} − 10 = ${a-10}.`)},
()=>{const a=R(1,5),b=R(1,9-a);return num(EQ(`${a*10} + ${b*10} = ${BL}`),(a+b)*10,`${n_(a,'ten')} and ${n_(b,'ten')} make ${a+b} tens. ${a*10} + ${b*10} = ${(a+b)*10}.`)},
()=>{const a=R(3,9),b=R(1,a-1);return num(EQ(`${a*10} − ${b*10} = ${BL}`),(a-b)*10,`${a} tens take away ${n_(b,'ten')} is ${n_(a-b,'ten')}. ${a*10} − ${b*10} = ${(a-b)*10}.`)},
()=>{const a=R(12,69),k=R(1,3);return num(`The ball is at ${a}. The team gets ${k===1?'1 first down':k+' first downs'}. Each one is 10 yards. Where is the ball now?`,a+10*k,`Count up by ten ${k===1?'once':k+' times'}. ${a} + ${10*k} = ${a+10*k}.`)},
]}]);

U(1,'Shapes, Clocks, and Size','Foxes','#c8452b','#fff3e0','Spot shapes, share fairly, read clocks, and measure your gear.',[
{t:'Shapes',tip:'Count the sides. Then count the corners.',cards:[
['Flat shapes',p('We name flat shapes by their <b>sides</b> and <b>corners</b>.')+`<div class="shr">${[['triangle','Triangle','3 sides'],['square','Square','4 equal sides'],['rectangle','Rectangle','4 sides, 4 square corners'],['hexagon','Hexagon','6 sides']].map(([k,n,d])=>`<div>${shp(k)}<b>${n}</b><small>${d}</small></div>`).join('')}</div>`],
['Turning does not change it',p('A triangle is still a triangle when you turn it. Color and size do not matter either.')+`<div class="shr">${[0,40,180].map(r=>`<div>${shp('triangle',100,r)}</div>`).join('')}</div>`],
['Solid shapes',p('Solid shapes are ones you can pick up.')+`<div class="shr">${[['cube','Cube','like a box'],['sphere','Sphere','like a basketball'],['cone','Cone','like a field cone'],['cylinder','Cylinder','like a water can']].map(([k,n,d])=>`<div>${shp(k)}<b>${n}</b><small>${d}</small></div>`).join('')}</div>`]],
g:[
()=>{const k=P(['triangle','square','rectangle','hexagon','circle','trapezoid']);const alt={triangle:['square','hexagon','circle'],square:['triangle','hexagon','circle'],rectangle:['triangle','hexagon','circle'],hexagon:['triangle','rectangle','circle'],circle:['triangle','square','hexagon'],trapezoid:['triangle','circle','hexagon']}[k];const why={triangle:'It has 3 sides.',square:'It has 4 equal sides and 4 square corners.',rectangle:'It has 4 sides and 4 square corners.',hexagon:'It has 6 sides.',circle:'It is round and has no corners.',trapezoid:'It has 4 sides. The top is shorter than the bottom.'}[k];return mc('What shape is this?',k,alt,why,{fig:shp(k,130)})},
()=>{const [k,n]=P([['triangle',3],['square',4],['rectangle',4],['hexagon',6],['trapezoid',4],['pentagon',5]]);return num('How many sides does this shape have?',n,`Count around the edge. It has ${n} sides.`,{fig:shp(k,130,P([0,15,30]))})},
()=>{const k=P(['cube','sphere','cone','cylinder']);return mc('What is this solid shape called?',k,['cube','sphere','cone','cylinder'],{cube:'A cube has 6 square faces, like a box.',sphere:'A sphere is round all over, like a basketball.',cone:'A cone has a point on top, like a field cone.',cylinder:'A cylinder has a circle at each end, like a can.'}[k],{fig:shp(k,130)})},
()=>{const k=P(['triangle','hexagon','square']),o={triangle:['square','hexagon','circle'],hexagon:['triangle','square','pentagon'],square:['triangle','hexagon','pentagon']}[k];return mc(`Tap the ${k}.`,shp(k,90),o.map(x=>shp(x,90)),{triangle:'A triangle has 3 sides.',hexagon:'A hexagon has 6 sides.',square:'A square has 4 equal sides.'}[k],{pic:1})},
()=>{const [q,a]=P([['I have 3 sides and 3 corners. What am I?','triangle'],['I have 6 sides. What am I?','hexagon'],['I am flat and round with no corners. What am I?','circle'],['I have 4 equal sides and 4 square corners. What am I?','square']]);return mc(q,a,['triangle','hexagon','circle','square'],`That is a ${a}.`)},
]},
{t:'Halves and Fourths',tip:'All the parts must be the same size.',cards:[
['Fair shares',p('When we share fairly, every part is <b>equal</b>.')+fbar(1,2)+p('This one is fair.')+ubar()+p('This one is not fair. One part is bigger.')],
['Halves',p('2 equal parts are called <b>halves</b>. One part is one <b>half</b>.')+pie(1,2)+key('A football game has 2 halves. They are the same length!')],
['Fourths',p('4 equal parts are called <b>fourths</b>, or <b>quarters</b>.')+pie(1,4)+key('A football game has 4 quarters!')]],
g:[
()=>{const d=P([2,4]);return mc('What are these equal parts called?',d===2?'halves':'fourths',['halves','fourths','wholes'],`There are ${d} equal parts, so they are ${d===2?'halves':'fourths'}.`,{fig:P([pie,fbar])(0,d),keep:1})},
()=>{const ok=P([0,1]);return yn('Are the parts equal?',!!ok,ok?'Yes. Each part is the same size.':'No. One part is bigger than the other.',{fig:ok?fbar(1,2):ubar()})},
()=>{const d=P([2,4]);return mc('How much is colored in?',d===2?'one half':'one fourth',['one half','one fourth','the whole thing'],`1 out of ${d} equal parts is one ${d===2?'half':'fourth'}.`,{fig:P([pie,fbar])(1,d),keep:1})},
()=>{const d=P([2,4]);return mc(`${P(NM)} cuts a pizza into ${d===2?'halves':'fourths'}. How many equal slices are there?`,d,[2,3,4,5],`${d===2?'Halves':'Fourths'} means ${d} equal parts.`)},
()=>{const a=P([0,1]);return mc(`The same size pizza is cut two ways. Which slice is ${a?'bigger':'smaller'}?`,a?'one half':'one fourth',['one half','one fourth','they are the same'],'More slices means smaller slices. One half is bigger than one fourth.',{keep:1})},
]},
{t:'Telling Time',tip:'The short hand tells the hour. Read it first.',cards:[
['Two hands',p('The <b>short</b> hand shows the hour. The <b>long</b> hand shows the minutes.')+clock(3,0)+p('The long hand is on 12 and the short hand is on 3. It is <b>3:00</b>, or 3 o’clock.')],
['Half past',p('When the long hand is on 6, it is <b>half past</b>. That is 30 minutes.')+clock(7,30)+p('The short hand is between 7 and 8. It is <b>7:30</b>.')],
['Watch out!',p('At half past, the short hand sits between two numbers. Use the number it already <b>passed</b>.')+clock(1,30)+p('This is 1:30, not 2:30.')]],
g:[
()=>{const h=R(1,12),m=P([0,30]),o=h%12+1;return mc('What time is it?',tm(h,m),[tm(h,30-m),tm(o,m),tm(m?6:12,h===12?0:m===0?30:0)],m?`The short hand is past ${h}. The long hand is on 6. It is ${tm(h,30)}.`:`The short hand is on ${h}. The long hand is on 12. It is ${tm(h,0)}.`,{fig:clock(h,m)})},
()=>{const h=R(1,12),m=P([0,30]);const a=clock(h,m,110);return mc(`Which clock shows ${tm(h,m)}?`,a,[clock(h,30-m,110),clock(h%12+1,m,110),clock((h+5)%12+1,30-m,110)],m?`Look for the long hand on 6 and the short hand just past ${h}.`:`Look for the long hand on 12 and the short hand on ${h}.`,{pic:1})},
()=>{const h=R(1,12);return mc(`Half past ${h} is the same as…`,tm(h,30),[tm(h,0),tm(h%12+1,30),tm(h%12+1,0)],`Half past means 30 minutes after. Half past ${h} is ${tm(h,30)}.`)},
()=>{const h=R(1,11);return mc(`The game starts at ${tm(h,0)}. It is 1 hour later. What time is it?`,tm(h+1,0),[tm(h,0),tm(h,30),tm(h===11?1:h+2,0)],`One hour after ${tm(h,0)} is ${tm(h+1,0)}.`,{fig:clock(h,0)})},
()=>{const m=P([0,30]);return mc(`It is ${m?'half past the hour':'exactly on the hour'}. Where is the long hand?`,m?'on the 6':'on the 12',['on the 6','on the 12','on the 3'],m?'At half past, the long hand points to 6.':'On the hour, the long hand points to 12.')},
]},
{t:'Longer and Shorter',tip:'Line up the ends. Then count.',cards:[
['Compare lengths',p('Line things up at one end. Then you can see which is longer.')+lens([['Towel',9],['Flag',5]])+p('The towel is <b>longer</b>. The flag is <b>shorter</b>.')],
['Measure with the same thing',p('How long is the bench? Lay footballs end to end and count them.')+SV(240,60,[0,1,2,3,4].map(i=>ball(30+i*36,44,1)).join('')+'<rect x="12" y="8" width="180" height="18" rx="4" class="gb g1"/>','bench measured with footballs',320)+p('The bench is <b>5 footballs</b> long.')+key('No gaps. No overlaps!')],
['Put three in order',p('Shortest to longest: flag, towel, bench.')+lens([['Flag',3],['Towel',6],['Bench',10]])]],
g:[
()=>{const s=SH([3,5,7,9]).slice(0,3),l=['Red','Blue','Green'],big=P([0,1]),w=l[s.indexOf(big?Math.max(...s):Math.min(...s))];return mc(`Which bar is the ${big?'longest':'shortest'}?`,w,l,`The ${w} bar is the ${big?'longest':'shortest'}.`,{fig:lens(l.map((x,i)=>[x,s[i]])),keep:1})},
()=>{const n=R(3,8);return num('How many footballs long is the bar?',n,`Count the footballs end to end. It is ${n} footballs long.`,{fig:SV(n*36+26,60,Array.from({length:n},(_,i)=>ball(30+i*36,44,1)).join('')+`<rect x="12" y="8" width="${n*36}" height="18" rx="4" class="gb g1"/>`,'bar measured with footballs',n*46+30)})},
()=>{const a=R(6,10),b=R(2,a-1);return num('How many squares longer is the top bar?',a-b,`Find the gap. ${a} − ${b} = ${a-b}.`,{fig:SV(a*30+8,78,Array.from({length:a},(_,i)=>`<rect x="${4+i*30}" y="4" width="30" height="30" class="sq"/>`).join('')+Array.from({length:b},(_,i)=>`<rect x="${4+i*30}" y="44" width="30" height="30" class="sq s2"/>`).join(''),'two bars made of squares',a*38)})},
()=>{const [a,b,c]=P([['bat','towel','bench'],['rope','pole','fence'],['sock','scarf','banner']]);const up=P([0,1]);return mc(`The ${a} is shorter than the ${b}. The ${b} is shorter than the ${c}. Which is the ${up?'longest':'shortest'}?`,up?c:a,[a,b,c],`In order from shortest to longest: ${a}, ${b}, ${c}.`)},
()=>mc('You want to measure a bench with footballs. What is the right way?','Put them end to end with no gaps',['Leave big spaces between them','Stack them on top of each other','Use a football and a shoe'],'Use the same thing each time, end to end, with no gaps.'),
]}]);
