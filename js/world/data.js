// ---------- world data ----------
const RM={E:[0,1,'Entrance Hall',0x4a3a34],L:[1,1,'Living Room',0x3f4a3c],K:[2,1,'Kitchen',0x4a4a3a],U:[0,0,'Upper Floor',0x3a3a4a],S:[1,0,'Abandoned Study',0x4a3a3a],X:[2,0,'Secret Room',0x2a2a3a],B:[0,2,"Children's Bedroom",0x4a3a4a],M:[1,2,'Basement',0x2c3238],T:[2,2,'Storage Room',0x3a3630],G:[1,3,'Underground Passage',0x20262a]};
const CN=[['E','L'],['L','K'],['E','U','pw'],['U','S','study'],['S','X','silver'],['E','B'],['L','M','brass'],['M','T'],['K','T'],['M','G','pw']];
const LH={pw:'The power is off. The lock is electric.',study:'It needs a small key. A child would hide one in a toy.',silver:'A silver keyhole. Something in the study safe?',brass:'A brass keyhole. Kitchens hide keys.'};
const at=(c,r)=>Object.keys(RM).find(q=>RM[q][0]==c&&RM[q][1]==r),cn=(a,b)=>CN.find(c=>(c[0]==a&&c[1]==b)||(c[0]==b&&c[1]==a)),ctr=q=>[RM[q][0]*10+5,RM[q][1]*10+5],rmAt=(x,z)=>at(Math.floor(x/10),Math.floor(z/10))||'E';
const has=n=>S.inv.includes(n);
function note(id,txt,f){RDF=1;if(!S.notes[id]){S.notes[id]=txt;if(f)S.frag++;tone(300,.6,'sine',.2)}sub(txt)}
const give=(n,msg)=>{RDF=1;if(has(n))return sub('Nothing else here.');S.inv.push(n);tone(520,.3);sub(msg)};
const clue=(id,t)=>{if(!S.notes[id])S.cl=(S.cl||0)+1;note(id,t);if(S.cl==6&&!S.hint){S.hint=1;setTimeout(()=>sub('The pieces fit. When he corners you, hold up the badge (Use) and say his name.'),4500)}};
const lore=(id,t)=>{if(!S.notes[id])S.lr=(S.lr||0)+1;note(id,t)};
const sk=(id,t)=>{if(!S.sl)return sub('Crumbling brick. Nothing behind it, as far as you can tell.');if(!S.notes[id])S.sk=(S.sk||0)+1;note(id,t)};
const PR=[
['M',-4,-0.5,'Loose bricks',0x5a4a44,()=>sk('s1','A column of names: Van der Laan, 1927. Slamet, 1941. Wiryo, 1962. Hartono, 1998. Below them, in fresh ink, a single letter: R.')],
['M',4,0.5,'Loose bricks',0x5a4a44,()=>sk('s2','The hat is not a disguise. It is a title. Whoever wears it forgets their face, then their name. The Caretaker is simply whoever stayed.')],
['M',0,-4,'Loose bricks',0x5a4a44,()=>sk('s3','The Keeper stands between the house and the child. When the Keeper tires, the house hungers for a successor: someone who already loves the child.')],
['G',0,3.5,'Loose bricks',0x5a4a44,()=>sk('s4','Scratched by Hartono: I am forgetting the name on my badge. When I am gone the hat will look for a new head. Do not let it find the boy. Do not let it find the man he became.')],
['U',3.5,3.5,'Music box',0x6a5a4a,()=>{if(S.sl){RDF=1;return sub('The box is empty now. It still hums the lullaby.')}if(!S.notes.mb)S.notes.mb='Music box (Upper Floor): a four-digit lock. Engraved: OPEN ME WITH THE YEAR THIS HOUSE WAS BORN. The brass plaque in the Entrance Hall names a year.';openKP()}],
['E',-3.5,-3.5,'PLN meter box',0x4a5a6a,()=>{if(S.pln){RDF=1;return sub('The meter is dead. The house has no power and the locks hang open.')}if(!S.power)return sub('The PLN meter is silent. The house has no power yet.');RDF=1;const l=Math.max(0,480-(S.pw||0));sub('Prepaid PLN meter: about '+Math.ceil(l/60)+' min of token left. When it hits zero, they cut the line.')}],
['E',3.5,-3,'Brass plaque page',0xcfc3a0,()=>lore('l1','Brass plaque: BUILT 1927 FOR THE VAN DER LAAN FAMILY. Scratched beneath it: Every house borrows time. Time is always repaid with a child.')],
['L',-3.5,-3.5,'Family tree page',0xcfc3a0,()=>lore('l2','Family tree: Sari (b. 1931), her daughter Dewi (b. 1963), her grandson Raka (b. 2000). Dewi birth year is circled. One year after the bargain.')],
['K',3.5,-3.5,'Recipe page',0xcfc3a0,()=>lore('l3','Nenek Sari recipe for sambal. In the margin: I still set a plate for the boy in the wall. He never eats.')],
['B',0,3.5,'Drawing page',0xcfc3a0,()=>lore('l4','A crayon drawing: a house, a tall man in a hat, a woman waving from an upstairs window, and a boy with no mouth. Written below: MAMA SAID IT IS JUST A STORY.')],
['T',-3.5,0,'Ledger page',0xcfc3a0,()=>lore('l5','Sari ledger: 1962. Husband dying. Borrowed forty years. Payment due: one child, not yet born. The house agreed. It collected from the future.')],
['M',0,3.5,'Ritual page',0xcfc3a0,()=>lore('l6','A chalk circle with nineteen places. Nenek: One seal for each year I watched from the window. The twentieth place is for the boy himself. Only the debtor can settle a debt.')],
['U',0,-3.5,'Dewi letter page',0xcfc3a0,()=>lore('l7','Dewi: Mama, Raka did not come home from school. The street has no such house. You never told me what you traded for my life. Tell me it was not him.')],
['X',3.5,3.5,'Confession page',0xcfc3a0,()=>lore('l8','Sari: I did not know it would take him at six. Hartono came in 1998 to stop it and the house kept him too. He chose to stay as the Caretaker so it would not eat the boy.')],
['G',3.5,2,'Tally page',0xcfc3a0,()=>lore('l9','Tally marks scratched into stone, rows and rows. At the end, in a child hand: 7,300 days. I am still here. I am still six.')],
['E',-3.5,3,'Old wardrobe',0x5a4a3a,()=>clue('c1','A wet raincoat hangs inside. The name tag reads INSP. HARTONO. It has not dried in decades.')],
['L',-3,3,'Case file page',0xcfc3a0,()=>clue('c2','Police file, 1998: three children vanished from this street. Investigating officer: Insp. Hartono. Last entry: Entering the house.')],
['K',-3,3,'Notebook page',0xcfc3a0,()=>clue('c3','Hartono notebook: Day 3. The doors move. A boy in the walls begs me not to say his name.')],
['T',3.5,3.5,'Evidence box',0x4a4a50,()=>clue('c4','Evidence logged by Hartono: a cassette, a school bag, one small shoe. Chain of custody signed: the Caretaker.')],
['S',-3.5,3,'Case record',0xcfc3a0,()=>clue('c5','A corkboard. Red string links every missing child to this house. At the center is a pinned hat. The Caretaker wears that hat.')],
['G',-3.5,2,'Police crate',0x3a4a5a,()=>{if(has('badge'))return sub('Empty.');S.inv.push('badge');tone(520,.3);clue('c6','Inside: a police badge, no. 4419. The name is scratched but readable: HARTONO.')}],
['U',-3,3,'Last tape recorder',0x333333,()=>clue('c7','Tape: If you hear this, the Caretaker is me. I keep the house from taking more. If I ever catch you, show my badge and say my name: Hartono.')],
['E',0,-3.6,'Wall of photographs',0x7a6a55,()=>note('e1','A boy in school uniform before this house. Dated 1962. The boy is me.')],
['E',3.5,3.5,'Mirror',0x556677,()=>note('e2','The door I came in by is gone. Only wallpaper.')],
['L',0,-3,'Radio',0x554433,()=>note('l1','Static. Under it, Nenek humming the lullaby she sang to me.')],
['L',3,3,'Fuel can',0x8a2a20,()=>give('fuel','A jerrycan, half full. Heavy with promise.')],
['T',-3.5,3,'Generator',0x4a5a4a,()=>{if(S.gen){RDF=1;return sub('The generator hums.')}if(!has('fuel'))return sub('Out of fuel. Someone kept a can in the living room.');S.gen=1;RDF=1;tone(60,1.5,'triangle',.5);sub('The generator roars. Light now hurts the Caretaker far more.')}],
['K',-3,-3,'Rice cupboard',0x6a5a3a,()=>give('brass','A brass key behind the rice jars.')],
['K',3,2,'Diary page',0xcfc3a0,()=>note('d1','Nenek: "The house keeps one child from every line. The year-marks are on the backs of the photographs."',1)],
['B',-3,-3,'Toy chest',0x7a4a3a,()=>give('study','A small key inside a wooden duck.')],
['B',3,3,'Photograph',0xcfc3a0,()=>note('p1','A boy, 1962. On the back: "4".',1)],
['T',-3,-3,'Fuse crate',0x5a5a3a,()=>give('fuse','A fuse, still warm.')],
['T',3,-3,'Photograph',0xcfc3a0,()=>note('p2','A woman, 1941. On the back: "1".',1)],
['T',0,3.5,'Tape recorder',0x333333,()=>note('rec','Tape: "Do not call the boy by name. It listens for the name." Then a child laughs. Then it is my laugh.',1)],
['M',-3,3,'Fuse box',0x445566,()=>{if(S.power){RDF=1;return sub('The lights hum.')}if(!has('fuse'))return sub('A fuse is missing.');S.power=1;RDF=1;tone(110,1,'triangle',.4);sub('Power returns. Upstairs and the passage unlock.')}],
['M',3,-3,'Diary page',0xcfc3a0,()=>note('d2','Nenek: "We gave him to the house to buy the family time. I will watch from the window until he is old."',1)],
['U',3,-3,'Stopped clock',0x6a5a4a,()=>note('u1','3:17. The hour I walked in.')],
['S',-3,-3,'Photograph',0xcfc3a0,()=>note('p3','A baby, 1998. On the back: "9".',1)],
['S',3,-3,'Unsent letter',0xcfc3a0,()=>note('lt','"Raka, the house never wanted you. It wanted the one we abandoned first: you, at six. Forgive us."',1)],
['S',3,3,'Study safe',0x222a2a,()=>{if(has('silver')){RDF=1;return sub('Empty.')}if(S.notes.p1&&S.notes.p2&&S.notes.p3){give('silver','4-1-9, oldest to youngest. The safe opens: a silver key.')}else sub('A 3-digit lock. The photographs may be marked on the back.')}],
['X',0,0,'Final record',0xe6d9bc,()=>{if(S.frag>=6){if(H.fin)return;H.fin=1;const Ls=['The record is in my own handwriting. The house is older than the street. It lends time, and time must be repaid with a child.','In 1962 Nenek Sari borrowed forty years to save her family. The house took payment from the future: me, at six.','My mother lived because I was taken. I exist because I was paid away. That is why the house will not let me go.','Hartono came to stop it and stayed as the Caretaker, standing between the house and the boy.','The Forgotten Child is the six-year-old I left behind. Only the debtor can settle a debt. So I choose him.'];if(S.sk>=4)Ls.push('The hat is a title, not a face. The house never wanted only a child. It wanted a keeper, and I grew just enough to wear it. It is waiting for me to choose.');Ls.forEach((s,i)=>setTimeout(()=>sub(s),i*4200));setTimeout(()=>{if(!run)return;if(S.sk>=4||allRead())askHat();else end('true')},Ls.length*4200);return}sub('The pages blur. Too many memories are missing. Search the house.')}],
['G',0,-4,'Exit gate',0x555a60,()=>{if(S.pln)return end('pln');if(has('silver'))return end('escape');sub('The gate needs a silver key.')}]];
