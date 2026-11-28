/* IntexiaU Institute badge modules for the City AI Guide. Version 1, Nov 2026.
   Content is general information about Florida law, not legal advice. Nothing here is stored or sent. */
window.MODULES=[
{id:"c1",title:"AI at Work for City Staff",who:"All staff",time:"25 min",source:"Chapter 119, F.S.; s. 282.3185, F.S.; the City AI Policy Toolkit",
summary:"The city policy, approved tools, checking output and what never goes into a tool.",
lessons:[
{t:"Your city's AI policy and the approved tool list",b:`<p>No Florida statute requires a city to adopt an AI policy. Most of the rules that matter already apply to your work: <b>public records</b> (Chapter 119, F.S.), the <b>Sunshine Law</b> (s. 286.011, F.S.), <b>cybersecurity</b> (s. 282.3185, F.S.) and federal <b>accessibility</b> rules. A city AI policy puts those rules in one place and says how they apply when you use an AI tool.</p>
<p>Three habits carry most of the weight:</p>
<ul><li><b>Use approved tools only.</b> Your city keeps a list of AI tools approved for city work. If a tool isn't on the list, don't use it for city business until it is. That includes free tools you find online and AI features that appear inside software the city already uses.</li>
<li><b>Know who owns the policy.</b> The policy names a person or office that keeps it current and answers questions. When you aren't sure, ask that person before you use the tool, not after.</li>
<li><b>Use your city account.</b> Do city work in a city account, so the work stays inside the city's records and security systems.</li></ul>
<h4>If your city has no policy yet</h4>
<p>Follow any interim guidance from the manager or IT, and apply the habits in this module. The records and Sunshine rules apply whether or not a policy exists.</p>
<div class="apply"><b>Pause and apply.</b> Write down the AI tools you have used for work this month, including AI features inside email, word processing or meeting software. For each, note whether you know it is approved and who you would ask.</div>`},
{t:"What never goes into a tool",b:`<p>Anything you type into an AI tool leaves your desk. Depending on the tool, it may be stored by the vendor, used to train the vendor's models, or seen by people outside the city. So some information never goes into a tool unless the tool is approved for it.</p>
<ul><li><b>Exempt and confidential information.</b> Florida law makes some records exempt or confidential, for example Social Security numbers, certain personal information of law enforcement and other protected employees, and security and firewall details (s. 119.071, F.S., and other statutes). Keep these out of any tool that isn't approved for them.</li>
<li><b>Residents' personal details.</b> Names with case details, health or benefit information, account numbers and similar details stay out unless your policy approves that tool for that use.</li>
<li><b>Security information.</b> Passwords, network details, building access codes and incident details never go into a general AI tool.</li>
<li><b>Unreleased decisions.</b> Draft negotiating positions, personnel matters and pending legal matters stay out unless the city attorney or your policy says otherwise.</li></ul>
<h4>Your prompts may be public records</h4>
<p>Under Florida law, what makes something a public record is its content and purpose, not its format (s. 119.011(12), F.S.). A prompt you write and the output you use on city business can be public records. Write prompts as if a resident might read them later, because one might.</p>
<div class="apply"><b>Pause and apply.</b> Think of one task you might hand to an AI tool. Rewrite your request so it gets the job done without any exempt, confidential or personal information.</div>`},
{t:"Checking the output before it leaves your desk",b:`<p>AI tools write fluent text that can still be wrong. They can invent facts, cite rules that don't exist, get dates and numbers wrong, or reflect bias in their training. You remain responsible for anything you send, post or decide.</p>
<ul><li><b>Check facts and citations</b> against the source: the ordinance, the statute, the budget, the agenda.</li>
<li><b>Read for tone and fairness.</b> Would this read well to every resident who might see it?</li>
<li><b>Keep a person in the loop.</b> AI output does not go to the public, and does not inform a decision about a resident, until a person has reviewed it.</li>
<li><b>Keep what you used.</b> If AI output supports a decision or a public document, keep it as your policy and the records schedule require.</li></ul>
<h4>Report problems</h4>
<p>If a tool gives a harmful or strange result, exposes information it shouldn't, or behaves in a way you didn't expect, stop using it for that task and tell the policy owner or IT. A security incident may need to be reported quickly under the city's cybersecurity program (s. 282.3185, F.S.).</p>
<div class="apply"><b>Pause and apply.</b> Name the person in your office who would review AI-assisted work before it goes to the public, and the person you would call if a tool misbehaved.</div>`}
],
quiz:[
{q:"Does a Florida statute require every city to adopt an AI policy?",o:["Yes, by July 1, 2027","No, but public records, Sunshine, cybersecurity and accessibility rules already apply to AI use","Only cities of 50,000 or more","Only if the city uses chatbots"],a:1,e:"No Florida statute requires a city AI policy. The laws that already govern city work still apply when staff use AI."},
{q:"A free AI tool you found online isn't on the city's approved list. What should you do?",o:["Use it for small tasks only","Use it with your personal account","Don't use it for city business until it's approved","Use it if a coworker already does"],a:2,e:"Approved tools only. Ask the policy owner about adding it."},
{q:"An AI feature appears inside software the city already uses. Is it covered by the approved tool rule?",o:["No, the software was already approved","Yes, AI features inside existing software count too","Only if it costs extra","Only if IT turned it on"],a:1,e:"AI features inside existing products count. They belong on the inventory and the approved list."},
{q:"What decides whether a prompt and its output are public records in Florida?",o:["Whether they are printed","Their content and purpose, made or received in connection with official business","Whether the tool is free","Whether they are longer than a page"],a:1,e:"Content and purpose, not format (s. 119.011(12), F.S.)."},
{q:"Which of these may go into an unapproved AI tool?",o:["A resident's Social Security number","Building access codes","A public meeting agenda that is already posted","A pending personnel matter"],a:2,e:"Published, public information is fine. Exempt, confidential, security and unreleased information stay out."},
{q:"An AI tool drafts a letter to a resident. What happens before it goes out?",o:["Nothing, the tool is approved","A person reviews it for accuracy, tone and fairness","It goes out with an AI label only","The vendor reviews it"],a:1,e:"Human review before AI output reaches the public."},
{q:"An AI tool cites an ordinance section you've never seen. What do you do?",o:["Trust it, AI tools read everything","Check the ordinance itself before using the citation","Delete the citation and send the rest unchecked","Ask the tool if it's sure"],a:1,e:"Check facts and citations against the source. Tools can invent citations."},
{q:"A tool shows another department's confidential data in its answer. What's your first step?",o:["Keep using it but avoid that topic","Stop using it for the task and tell the policy owner or IT","Post about it on social media","Email the vendor from your personal account"],a:1,e:"Stop and report. It may be a security incident the city must handle under its cybersecurity program."}
]},

{id:"c2",title:"Public Records and the Sunshine Law with AI",who:"Staff and clerks",time:"30 min",source:"Chapter 119, F.S.; s. 257.36, F.S.; General Records Schedule GS1-SL; s. 286.011, F.S.",
summary:"Prompts as records, retention, requests and the accidental quorum.",
lessons:[
{t:"Prompts and outputs as public records",b:`<p>Florida's public records law reaches any document, recording or other material, <b>regardless of its physical form</b>, made or received in connection with the transaction of official business (s. 119.011(12), F.S.). Florida courts read that to cover material meant to perpetuate, communicate or formalize knowledge. AI doesn't change the test.</p>
<ul><li>A <b>prompt</b> you write to draft a city memo can be a public record.</li>
<li>The <b>output</b> you keep, edit or send is very likely a public record.</li>
<li>A <b>chatbot conversation</b> with a resident on the city website is a record of a communication with the public.</li>
<li>Work done in a <b>personal account or on a personal device</b> is still a public record if it is city business. That is one reason to use city accounts.</li></ul>
<h4>Who holds the record?</h4>
<p>The city is the custodian, even when the vendor's servers hold the data. That is why contracts for AI tools need public records terms (s. 119.0701, F.S.), covered in the module on buying AI tools.</p>
<div class="apply"><b>Pause and apply.</b> Pick one AI tool your office uses. Find out where its chat history is kept, for how long, and whether you could produce it if a request came in tomorrow.</div>`},
{t:"Retention and requests",b:`<p>Florida agencies keep and destroy records under retention schedules set by the Department of State (s. 257.36, F.S.). For cities, the main one is <b>General Records Schedule GS1-SL</b>. AI records fit the schedule by what they are, not by the tool that made them.</p>
<ul><li><b>Transitory messages</b> with short-term value, such as a quick draft request that leads nowhere, can usually be kept only until they lose their administrative value.</li>
<li><b>Records that support a decision</b>, or that become part of a final document, follow the schedule for that kind of record. Keep the AI output you relied on with the file.</li>
<li><b>Don't delete to avoid a request.</b> Once a request comes in, a record can't be destroyed even if its retention period runs out.</li></ul>
<h4>Answering a request</h4>
<p>A request for "all records about the stormwater project" may include AI prompts and outputs. Search the AI tools your office uses along with email and files, and have the records custodian review for exemptions before release (s. 119.07, F.S.).</p>
<div class="apply"><b>Pause and apply.</b> Ask your records management liaison which schedule item your office applies to AI drafts that end up in a final document, and write it down.</div>`},
{t:"The Sunshine Law and the accidental quorum",b:`<p>The Sunshine Law requires that meetings of two or more members of the same board or commission, where they discuss matters that may come before that body, be open to the public, reasonably noticed and recorded in minutes (s. 286.011, F.S.). It covers electronic exchanges as well as conversations in person.</p>
<p>AI tools create new ways to slip up:</p>
<ul><li><b>Shared AI workspaces.</b> If two commissioners edit or comment in the same AI chat or shared draft about an item coming before the commission, that exchange can be a meeting held outside the Sunshine.</li>
<li><b>Staff as a go-between.</b> Staff can brief each member separately, but should not carry one member's views or AI-drafted positions to another member.</li>
<li><b>Group tools.</b> A team AI assistant that summarizes one member's comments for others raises the same concern.</li></ul>
<h4>What staff can do</h4>
<p>Keep each member's AI-assisted drafts separate, send shared materials through the clerk in the usual way, and ask the city attorney when a tool lets members see each other's work.</p>
<div class="apply"><b>Pause and apply.</b> List any tool your office uses where commissioners or board members can see each other's comments. Flag it for the city attorney and the clerk.</div>`}
],
quiz:[
{q:"Under Florida law, can an AI prompt be a public record?",o:["No, prompts are never records","Yes, if it was made or received in connection with official business","Only if printed","Only if longer than one page"],a:1,e:"Records are defined by content and purpose, regardless of physical form (s. 119.011(12), F.S.)."},
{q:"A staff member drafts a city memo with AI on a personal phone. Is the work a public record?",o:["No, it's a personal device","Yes, city business is a public record wherever it is done","Only if the memo is sent","Only if the phone is city-paid"],a:1,e:"City business on a personal device or account is still a public record. Use city accounts."},
{q:"The vendor's servers hold the city's chatbot logs. Who is the records custodian?",o:["The vendor","Nobody","The city","The resident who chatted"],a:2,e:"The city stays responsible, which is why AI contracts need public records terms (s. 119.0701, F.S.)."},
{q:"Which schedule do Florida cities mainly use for retention?",o:["GS1-SL, the General Records Schedule for state and local government agencies","The federal records schedule","The vendor's default settings","None, cities set their own"],a:0,e:"GS1-SL, under the Department of State's authority (s. 257.36, F.S.)."},
{q:"An AI output became part of a final staff report. How long do you keep it?",o:["Delete it right away","As long as the schedule item for that kind of record requires","30 days","Until the vendor deletes it"],a:1,e:"Records that support a decision or a final document follow the schedule for that kind of record."},
{q:"A public records request arrives. The AI chat history it covers is past its retention period. What now?",o:["Delete it before responding","Keep it; records can't be destroyed once a request covers them","Ask the requester to narrow the request","Let the vendor decide"],a:1,e:"Never destroy records covered by a pending request."},
{q:"Two commissioners comment in the same shared AI draft on an item coming before the commission. What's the risk?",o:["None, it's just a draft","It may be a meeting outside the Sunshine under s. 286.011, F.S.","Only a records issue","Only if a quorum reads it"],a:1,e:"Electronic exchanges between two or more members on matters that may come before the board can be meetings subject to the Sunshine Law."},
{q:"How should staff handle AI-drafted materials for several commissioners?",o:["Share one AI workspace with all of them","Keep each member's work separate and send shared materials through the clerk","Forward one member's AI draft to the others","Ask the AI to merge their views"],a:1,e:"Keep members' work separate, use the clerk, and ask the city attorney when a tool lets members see each other's work."}
]},

{id:"c3",title:"AI for Elected Officials",who:"Elected officials",time:"25 min",source:"s. 286.011, F.S.; Chapter 119, F.S.; the City AI Policy Toolkit",
summary:"A short briefing for commissioners and council members.",
lessons:[
{t:"Your role: set direction and ask good questions",b:`<p>Commissioners and council members don't run the city's AI tools, but they shape how the city uses them. Your role is the same as with any other city function: set policy, approve the budget and contracts, and hold the city to its own rules.</p>
<ul><li><b>Policy.</b> Decide whether the manager issues an AI policy or the commission adopts one, and ask for regular reports on how it's working.</li>
<li><b>Budget and contracts.</b> AI tools often arrive as subscriptions or as new features in contracts the city already has. Ask what is AI, what data it uses, and what it costs over time.</li>
<li><b>Public trust.</b> Residents want to know when the city uses AI, how decisions about them are made, and who to call when something goes wrong.</li></ul>
<h4>Five questions to ask staff</h4>
<ol><li>Which AI tools does the city use today, including features inside existing software?</li><li>Who approves a new tool, and who owns the policy?</li><li>How are AI records kept and produced on request?</li><li>Where does a person review AI output before it reaches residents?</li><li>Are our website and chatbots accessible, and on track for the federal deadline?</li></ol>
<div class="apply"><b>Pause and apply.</b> Pick two of the five questions to raise at your next agenda briefing with the manager.</div>`},
{t:"The Sunshine Law and public records apply to you",b:`<p>The Sunshine Law applies when two or more members of the same body discuss matters that may come before it (s. 286.011, F.S.). AI tools make it easy to cross that line without meaning to.</p>
<ul><li><b>Don't share an AI chat or draft</b> with another member about a pending item. A shared workspace can turn into a meeting outside the Sunshine.</li>
<li><b>Don't ask staff to pass along</b> your AI-drafted position to another member.</li>
<li><b>Your own AI use on city business is a public record</b>, including on a personal device or account (Chapter 119, F.S.). Use city accounts where you can, and keep what you relied on.</li></ul>
<p>Violations of the Sunshine Law can bring penalties and can put the validity of the board's action at risk. When in doubt, ask the city attorney before you use a tool with another member.</p>
<div class="apply"><b>Pause and apply.</b> Check whether any AI tool you use for city business saves your chat history, and where. Ask the clerk how to keep or produce it if asked.</div>`},
{t:"Before you vote on an AI contract or policy",b:`<p>A short checklist helps the commission act with confidence.</p>
<ul><li><b>Public records terms.</b> Does the contract include the public records provisions Florida requires (s. 119.0701, F.S.)?</li>
<li><b>Data use.</b> Can the vendor use city or resident data to train its models? Can the city get its data back at the end?</li>
<li><b>Security.</b> Does the vendor have to report incidents quickly, so the city can meet its own reporting duties (s. 282.3185, F.S.)?</li>
<li><b>Accessibility.</b> If residents use the tool, does it meet WCAG 2.1 AA, the federal standard for city websites and apps?</li>
<li><b>Human review and a way to complain.</b> Who checks the output, and how can a resident reach a person?</li>
<li><b>Training.</b> Will staff be trained before they use it?</li></ul>
<p>Your city attorney and manager can answer these in a staff report. A "not yet" on any of them is a reason to ask for a plan, not always a reason to vote no.</p>
<div class="apply"><b>Pause and apply.</b> Ask the clerk to add these six questions to the staff report template for any agenda item that buys or approves an AI tool.</div>`}
],
quiz:[
{q:"What is an elected official's main role with city AI tools?",o:["Running the tools day to day","Setting policy, approving budgets and contracts, and holding the city to its rules","Writing prompts for staff","Testing every tool personally"],a:1,e:"The same role as with any city function: direction, approval and oversight."},
{q:"Two council members want to edit one AI draft of a resolution coming before the council. What should they do?",o:["Share the AI chat; it's faster","Work separately and discuss it at a noticed meeting","Have staff merge their AI drafts and send it back to both","Use a private group chat"],a:1,e:"Shared AI workspaces about pending items can be meetings outside the Sunshine (s. 286.011, F.S.)."},
{q:"A commissioner uses a personal AI account to draft a city newsletter column. Is that a public record?",o:["No, the account is personal","Yes, city business is a public record wherever it's done","Only after publication","Only if staff help"],a:1,e:"Chapter 119 reaches city business regardless of device or account."},
{q:"Which question belongs in a staff report on an AI contract?",o:["Does it include the public records terms Florida requires?","Is the vendor's logo modern?","Can it write poems?","Is it the newest version?"],a:0,e:"Contracts for services on the city's behalf need s. 119.0701, F.S. public records terms."},
{q:"Why ask whether a vendor must report security incidents quickly?",o:["It's a marketing point","The city has its own incident reporting duties under s. 282.3185, F.S.","Vendors like to be asked","It lowers the price"],a:1,e:"Florida local governments must report certain incidents within set times, so they need prompt notice from vendors."},
{q:"Which accessibility standard applies to city websites and apps under the federal rule?",o:["WCAG 1.0","WCAG 2.1 AA","No standard","The vendor's own standard"],a:1,e:"The federal ADA Title II rule adopts WCAG 2.1 AA."},
{q:"Staff can't yet answer whether a tool has human review. What's a reasonable response?",o:["Approve it anyway","Ask for a plan and a date before or as a condition of approval","Ban all AI","Ignore the question"],a:1,e:"A gap is a reason to ask for a plan, not always a reason to vote no."},
{q:"Who should you ask before using an AI tool together with another member?",o:["The vendor","The city attorney","A resident","Nobody"],a:1,e:"The city attorney can tell you whether a use raises Sunshine Law concerns."}
]},

{id:"c4",title:"Buying and Approving AI Tools",who:"Procurement and IT",time:"35 min",source:"s. 119.0701, F.S.; s. 282.3185, F.S.; s. 119.071, F.S.; the City AI Policy Toolkit",
summary:"Inventory, procurement, contract clauses and the approved tool list.",
lessons:[
{t:"Start with an inventory",b:`<p>Before a city can approve AI tools, it needs to know what it already uses. AI often arrives without a purchase order: a new feature in email, meeting software, the permitting system or the website platform.</p>
<ul><li><b>Ask every department</b> what AI tools and AI features they use, for what tasks and with what data.</li>
<li><b>Check existing contracts and release notes</b> for AI features the vendor has turned on.</li>
<li><b>Record each tool</b>: name, vendor, department, owner, purpose, data used, whether residents interact with it, and where its records are kept.</li>
<li><b>Sort by risk.</b> Tools that touch residents, exempt information or decisions about people get reviewed first.</li></ul>
<p>The toolkit's AI use inventory worksheet gives you the columns. Keep the inventory current: it becomes the basis of the approved tool list.</p>
<div class="apply"><b>Pause and apply.</b> Pick one system your department uses every day. Check whether it has added AI features in the last year, and whether they are on or off.</div>`},
{t:"Contract terms that protect the city",b:`<p>Florida law already requires public records terms in contracts where a contractor acts on the city's behalf (s. 119.0701, F.S.). The contractor must keep and maintain public records, provide them on request, protect exempt and confidential records from disclosure, and meet requirements for keeping or transferring records when the contract ends. The contract must also name the city's custodian of public records and how to reach them.</p>
<p>For AI tools, add clauses on:</p>
<ul><li><b>Data use.</b> The vendor may not use city or resident data to train or improve its models without the city's written consent.</li>
<li><b>Logging.</b> Prompts, outputs and actions are logged and available to the city for the retention period.</li>
<li><b>Shutoff.</b> The city can turn off AI features without the vendor's help.</li>
<li><b>Incident notice.</b> The vendor reports security incidents and unexpected AI behavior to the city quickly enough for the city to meet its own reporting duties.</li>
<li><b>Exit.</b> The city gets its data back, in a usable format, at the end of the contract.</li>
<li><b>Accessibility.</b> Resident-facing tools meet WCAG 2.1 AA.</li></ul>
<p>The toolkit's vendor and contract checklist has model language. Your city attorney reviews final terms.</p>
<div class="apply"><b>Pause and apply.</b> Open one current software contract and check whether it includes the s. 119.0701 public records terms and says anything about AI or training on city data.</div>`},
{t:"Approval, security and the approved list",b:`<p>Approval is where the inventory and contract work come together.</p>
<ul><li><b>Review.</b> Before a tool goes on the approved list, check its purpose, the data it uses, its records handling, its security and its accessibility.</li>
<li><b>Security.</b> AI tools are part of the city's cybersecurity program. Florida local governments must adopt cybersecurity standards and report ransomware incidents within 12 hours and other serious incidents within 48 hours to the Cybersecurity Operations Center, the FDLE Cybercrime Office and the local sheriff (s. 282.3185, F.S.). The same law requires basic cybersecurity training for employees with network access within 30 days of starting and every year.</li>
<li><b>Approved list.</b> Publish a clear list of approved tools and approved uses. Note what data each tool may use. Remove tools that no longer pass review.</li>
<li><b>Review again.</b> Recheck tools when the vendor adds AI features, changes its terms, or has an incident.</li></ul>
<div class="apply"><b>Pause and apply.</b> Draft the five fields you would put on your city's approved tool list for each entry.</div>`}
],
quiz:[
{q:"Why start with an inventory?",o:["To count licenses for billing","Because AI often arrives as new features in software the city already uses","To pick a favorite vendor","It's required by federal law"],a:1,e:"Many AI tools arrive without a purchase order. You can't approve what you can't see."},
{q:"Which tools should be reviewed first?",o:["The cheapest","Those that touch residents, exempt information or decisions about people","The newest","The ones staff like most"],a:1,e:"Sort by risk and start with the highest."},
{q:"Which Florida statute requires public records terms in contracts where a contractor acts on the city's behalf?",o:["s. 119.0701, F.S.","s. 286.011, F.S.","s. 1006.28, F.S.","s. 282.3185, F.S."],a:0,e:"s. 119.0701, F.S. sets the contractor public records requirements."},
{q:"What should an AI contract say about training on city data?",o:["Nothing","The vendor may not use city or resident data to train its models without written consent","The vendor may use all data","Only anonymous data, without asking"],a:1,e:"Protect city and resident data with a clear data use clause."},
{q:"Why include a shutoff clause?",o:["So the city can turn off AI features without the vendor's help","To end the contract early","For marketing","It lowers the price"],a:0,e:"The city should be able to stop an AI feature itself if it misbehaves."},
{q:"How soon must a Florida local government report a ransomware incident under s. 282.3185, F.S.?",o:["Within 30 days","Within 12 hours of discovery","Within one week","Only if data was lost"],a:1,e:"Ransomware within 12 hours; other serious incidents within 48 hours."},
{q:"Under s. 282.3185, F.S., when must employees with network access complete basic cybersecurity training?",o:["Never","Within 30 days of starting and every year","Every five years","Only IT staff"],a:1,e:"Within 30 days of starting and annually."},
{q:"A vendor adds a new AI feature to an approved product. What next?",o:["Nothing, it's already approved","Review it again before staff use the new feature","Let each user decide","Cancel the contract"],a:1,e:"Recheck tools when vendors add AI features or change terms."}
]},

{id:"c5",title:"Resident-Facing AI",who:"Communications and IT",time:"30 min",source:"28 C.F.R. part 35, subpart H (as amended Apr 2026); Chapter 119, F.S.; the City AI Policy Toolkit",
summary:"Chatbots, accessibility, disclosure and human review.",
lessons:[
{t:"Accessibility comes first",b:`<p>Under the federal ADA Title II rule, city and county websites and mobile apps, including chatbots and other AI features on them, must meet <b>WCAG 2.1 Level AA</b> (28 C.F.R. part 35, subpart H). In April 2026 the U.S. Department of Justice moved the deadlines back by one year:</p>
<table><tr><th>Who</th><th>Deadline</th></tr><tr><td>Cities and counties of 50,000 people or more</td><td>April 26, 2027</td></tr><tr><td>Cities under 50,000, and special districts</td><td>April 26, 2028</td></tr></table>
<p>For AI tools that means, among other things:</p>
<ul><li>A chatbot works with a keyboard alone and with screen readers.</li>
<li>Text has enough contrast and can be resized.</li>
<li>Timeouts can be extended, and there is a clear way to reach a person.</li>
<li>AI-made images and documents posted to the site have accurate alternative text and accessible formats.</li></ul>
<p>Ask the vendor for an accessibility report, and test the tool yourself with a keyboard and a screen reader before launch.</p>
<div class="apply"><b>Pause and apply.</b> Try your city website's chatbot or search box using only the Tab and Enter keys. Note where you got stuck.</div>`},
{t:"Tell residents, and give them a person",b:`<p>Residents trust a city that tells them how it works. For AI that means:</p>
<ul><li><b>Say when they are talking to AI.</b> A chatbot should say so at the start, in plain words.</li>
<li><b>Offer a person.</b> Give a clear way to reach staff by phone, email or form, and say when they can expect an answer.</li>
<li><b>Post the list.</b> Publish which AI tools the city uses with residents, what they do and how to comment. The toolkit's resident notice kit has a plain FAQ.</li>
<li><b>Remember the records.</b> Chatbot conversations about city business are public records (Chapter 119, F.S.). Tell residents that what they type may become a public record, and don't ask them for information the tool doesn't need.</li></ul>
<div class="apply"><b>Pause and apply.</b> Write the two-sentence notice your chatbot would show before a resident starts typing.</div>`},
{t:"Accuracy, languages and review",b:`<p>A wrong answer from a city chatbot can send a resident to the wrong office, miss a deadline or misstate a fee. Build in checks:</p>
<ul><li><b>Limit the sources.</b> Point the tool at approved city pages and documents, not the open web.</li>
<li><b>Stay out of advice.</b> A city chatbot gives general information, not legal, tax or benefits advice, and says so.</li>
<li><b>Test before launch</b> with real questions from residents, including in the languages your residents speak, and recheck after each update.</li>
<li><b>Review regularly.</b> Sample conversations each month, fix wrong answers at the source page, and track complaints.</li>
<li><b>Human review for anything public.</b> AI-drafted posts, notices and translations get a person's review before they go out.</li></ul>
<div class="apply"><b>Pause and apply.</b> List five questions residents ask your department most. Those are your first test questions for any chatbot.</div>`}
],
quiz:[
{q:"Which standard applies to city websites, apps and chatbots under the federal ADA Title II rule?",o:["WCAG 2.1 Level AA","No standard","WCAG 1.0","Whatever the vendor chooses"],a:0,e:"28 C.F.R. part 35, subpart H adopts WCAG 2.1 AA."},
{q:"After the April 2026 extension, when must a city of 80,000 people meet the rule?",o:["April 24, 2026","April 26, 2027","April 26, 2028","There is no deadline"],a:1,e:"Cities of 50,000 or more: April 26, 2027."},
{q:"A town of 12,000 people: what is its deadline?",o:["April 26, 2027","April 26, 2028","Never","January 1, 2027"],a:1,e:"Under 50,000, and special districts: April 26, 2028."},
{q:"What should a city chatbot say at the start?",o:["Nothing","That the resident is talking to an AI tool, and how to reach a person","Only the vendor's name","A legal disclaimer in small print"],a:1,e:"Tell residents they are talking to AI and give them a person."},
{q:"Are chatbot conversations about city business public records?",o:["No","Yes, under Chapter 119, F.S.","Only if printed","Only if the resident agrees"],a:1,e:"They are records of communications with the public."},
{q:"Where should a city chatbot get its answers?",o:["The open web","Approved city pages and documents","Social media","Any source the tool likes"],a:1,e:"Limit sources to approved city content."},
{q:"A resident asks the chatbot whether they qualify for a tax exemption. What should it do?",o:["Give a firm yes or no","Give general information, say it isn't advice, and point to the office that decides","Refuse to answer anything","Ask for their Social Security number"],a:1,e:"General information only, with a path to a person."},
{q:"How often should someone review chatbot conversations?",o:["Never","Regularly, for example a monthly sample","Only after a complaint to the commission","Once at launch"],a:1,e:"Sample conversations regularly and fix wrong answers at the source."}
]},

{id:"c6",title:"Supervising AI in Your Department",who:"Managers",time:"30 min",source:"Chapter 119, F.S.; s. 282.3185, F.S.; the City AI Policy Toolkit",
summary:"Human review, records, incidents and training your team.",
lessons:[
{t:"Human review and decisions about residents",b:`<p>As a manager you decide where AI fits in your department's work and where a person must stay in charge. The rule of thumb in the City AI Policy Toolkit: <b>AI output does not reach the public, and does not inform a decision about a resident, until a person has reviewed it.</b></p>
<ul><li><b>Map the work.</b> For each AI use, name the task, the tool, the reviewer and what the reviewer checks.</li>
<li><b>Decisions stay human.</b> Permits, code enforcement, benefits, hiring, discipline and similar decisions are made by people. AI can help draft or summarize; it doesn't decide.</li>
<li><b>Make review real.</b> A reviewer needs time and the source material to check against. A rubber stamp is not review.</li>
<li><b>Keep the trail.</b> When AI output supports a decision, keep it with the file under the records schedule.</li></ul>
<div class="apply"><b>Pause and apply.</b> Pick one process in your department where staff could use AI. Write down who reviews the output and what they check.</div>`},
{t:"Incidents and problems",b:`<p>Things will go wrong: a tool gives a resident wrong information, a staff member pastes exempt data into an unapproved tool, or a vendor reports a breach. Your job is to make reporting easy and fast.</p>
<ul><li><b>Tell staff what to report</b> and to whom: wrong or harmful output, data put in the wrong tool, unexpected AI behavior, and anything that looks like a security problem.</li>
<li><b>Bring in IT right away</b> for anything that may be a security incident. Florida local governments must report ransomware within 12 hours and other serious incidents within 48 hours (s. 282.3185, F.S.), so delays matter.</li>
<li><b>Fix the cause.</b> Correct the source page, retrain staff, change the tool's settings, or take the tool off the approved list.</li>
<li><b>No blame for reporting.</b> People report more when they don't fear punishment for honest mistakes.</li></ul>
<div class="apply"><b>Pause and apply.</b> Write the one-line instruction you would give your team: "If an AI tool does something wrong, tell ___ by ___."</div>`},
{t:"Training and keeping things current",b:`<p>Your team should be trained before they use AI for city work, and the department's part of the inventory should stay current.</p>
<ul><li><b>Before use.</b> Staff take the AI at Work for City Staff module and any module that fits their role, such as public records for clerks or resident-facing AI for communications staff.</li>
<li><b>Cybersecurity training</b> required by s. 282.3185, F.S. continues as usual: within 30 days of starting and every year.</li>
<li><b>Update the inventory</b> when your department starts, changes or stops using a tool.</li>
<li><b>Talk about the work.</b> AI changes tasks. Ask how each change affects the people who do the work today and what training they need to take on new roles.</li></ul>
<div class="apply"><b>Pause and apply.</b> List your team members and the badge module each should take first.</div>`}
],
quiz:[
{q:"What is the toolkit's rule of thumb for AI output?",o:["AI output can go straight to the public","AI output doesn't reach the public or inform a decision about a resident until a person reviews it","Only the vendor reviews output","Review is optional for approved tools"],a:1,e:"Human review before output reaches the public or informs a decision."},
{q:"Who decides a code enforcement case?",o:["The AI tool","A person; AI can help draft or summarize","The vendor","Whoever is fastest"],a:1,e:"Decisions about residents stay with people."},
{q:"What makes human review real rather than a rubber stamp?",o:["A signature only","Time and the source material to check against","Reading the first line","Asking the AI if it's right"],a:1,e:"Reviewers need time and sources."},
{q:"AI output supported a permit decision. What happens to it?",o:["Delete it","Keep it with the file under the records schedule","Send it to the vendor","Post it on social media"],a:1,e:"Keep the trail under Chapter 119 and the retention schedule."},
{q:"A staff member pasted exempt data into an unapproved tool. What should the manager do first?",o:["Wait and see","Bring in IT right away and follow the incident process","Fire the employee","Delete the tool from their computer and say nothing"],a:1,e:"It may be a security incident with short reporting times under s. 282.3185, F.S."},
{q:"Why encourage reporting without blame?",o:["It's required by the vendor","People report more, and faster, when honest mistakes aren't punished","To avoid paperwork","It isn't useful"],a:1,e:"Fast reporting limits harm."},
{q:"When should staff be trained on AI?",o:["After a problem","Before they use AI for city work","Only if they ask","Every ten years"],a:1,e:"Train before use."},
{q:"When should the department update the AI inventory?",o:["Once, at the start","Whenever it starts, changes or stops using a tool","Only during audits","Never"],a:1,e:"Keep the inventory current."}
]}
];
