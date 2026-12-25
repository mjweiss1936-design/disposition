'use strict';
/* ======================================================================
   CASES. All patients are fictional. Keep ids stable: saved progress is keyed by id.
   Dispositions: med = medical admission/floor · obs = observe and reassess · vol = voluntary inpatient psych
                 inv = involuntary hold/admission · dc = discharge with a plan
   ans = the disposition · also = a defensible second choice, with a note · no = why the others are wrong
   one / dispo = the model answer in labeled parts (the parts double as the checklist)
   push = two attending follow-ups: [question, strong answer]
   ====================================================================== */
const DISPO={
 med:{ic:"🩺",n:"Medical admission",cl:"Stay on the medical floor",s:"Medicine is primary, C/L follows",c:"#2a6fb0"},
 obs:{ic:"⏳",n:"Observe and reassess",cl:"Observe and reassess",s:"Overnight, observation or crisis unit",c:"#b7791f"},
 vol:{ic:"🤝",n:"Inpatient psych, voluntary",cl:"Inpatient psych, voluntary",s:"They agree and can consent",c:"#7b4bb7"},
 inv:{ic:"🔒",n:"Inpatient psych, involuntary",cl:"Inpatient psych, involuntary",s:"They refuse and meet hold criteria",c:"#b8392f"},
 dc:{ic:"🏠",n:"Discharge with a plan",cl:"Psychiatrically cleared",s:"Safety plan and follow-up",c:"#1f8a5b"}};
const SET={ED:{n:"Emergency department",ic:"🚑",o:["med","obs","vol","inv","dc"]},CL:{n:"Medical floor (C/L)",ic:"🏥",o:["med","vol","inv","dc"]}};

const CASES=[
{id:1,set:"ED",ic:"💔",t:"Cuts on the forearm after a breakup",
 call:"“24-year-old, cut herself tonight, says she's suicidal. Can you see her?”",
 chart:[
  ["👤","Who","24-year-old woman with borderline personality disorder. In DBT for a year. Two admissions, the last 3 years ago. No past suicide attempts."],
  ["📖","Story","Her partner broke up with her tonight. She made several shallow cuts, then texted her roommate, who drove her here. “I wanted the feeling to stop. I didn't want to die.”"],
  ["🧠","Exam","Tearful at first, now calm and joking with the nurse. Passive thoughts of death most weeks for years, no different today. No plan or intent. Not psychotic. Sober."],
  ["🩺","Medical","Wounds are superficial and cleaned. Vitals normal."],
  ["☎️","Collateral","Her roommate is staying with her tonight and will lock up the blades and pills. Her therapist confirms a visit tomorrow at 2 PM."]],
 one:[["Who","24-year-old woman with borderline personality disorder, in DBT"],["Why she's here","brought by her roommate after superficial cutting triggered by a breakup tonight"],["Key findings","now calm, sober and not psychotic, with chronic passive thoughts at her baseline"],["Safety","no plan, no intent and no past suicide attempts"]],
 ans:"dc",also:{obs:"Defensible if she were still in crisis or you had no collateral. Here she has settled and the plan is confirmed."},
 dispo:[["Disposition","discharge home with a safety plan"],["Because","her suicidal thoughts are at their chronic baseline, she has no plan or intent, and the crisis has settled"],["Main risk","more self-harm if the breakup escalates"],["What makes it safe","her roommate stays tonight and locks up blades and pills, and she sees her therapist at 2 PM tomorrow"]],
 push:[["“She cut herself and said she's suicidal. Why aren't you admitting her?”","Her long-term risk is higher than average, but her short-term risk is back at baseline. She cut to relieve distress, she sought help, and she has no intent. Admission wouldn't lower her long-term risk and would interrupt the DBT that's working."],
  ["“What if she cuts again tonight?”","That's the likeliest bad outcome, and we've planned for it. She has written coping steps, her roommate is there, the means are locked up, and she knows to use 988 or come back if she has any intent to die."]],
 no:[["vol","Admission is for risk that a home plan can't hold. Hers can."],["inv","No intent, and she's taking part in her own safety plan. She doesn't meet criteria."],["med","The wounds are superficial and need no medical admission."]],
 flip:"New intent or a plan, no one home tonight, an unreachable therapist, or risk clearly above her baseline.",
 pearl:"Say “chronic risk is elevated, acute risk is at baseline.” Attendings listen for that sentence."},

{id:2,set:"ED",ic:"🔫",t:"“I'm fine now. I want to go home.”",
 call:"“58-year-old, wife called 911. He says it's a misunderstanding and he wants to leave.”",
 chart:[
  ["👤","Who","58-year-old man with no psychiatric history. Lost his job 2 months ago. His wife filed for divorce last week."],
  ["📖","Story","His wife found a goodbye note, his will laid out, and his handgun loaded on the desk. He tells you, “I was just having a bad day.”"],
  ["🧠","Exam","Polite, guarded, flat. Looks away when you ask about the note. Denies suicidal thoughts. Not sleeping, lost 12 lb. Not psychotic. Sober."],
  ["🩺","Medical","Vitals and labs normal."],
  ["☎️","Collateral","His wife says he's been drinking nightly and gave his watch to their son on Sunday. There are 4 more guns in the house. He refuses to let anyone remove them, and refuses admission."]],
 one:[["Who","58-year-old man with no psychiatric history, a recent job loss and a pending divorce"],["Why he's here","brought by EMS after his wife found a goodbye note and a loaded handgun"],["Key findings","guarded and minimizing, with poor sleep, weight loss and nightly drinking"],["Safety","he prepared for suicide, has gun access, and won't let anyone remove the guns"]],
 ans:"inv",
 dispo:[["Disposition","involuntary inpatient psychiatry"],["Because","he took clear steps toward suicide (a note, a loaded gun, his will, giving things away) and he's refusing admission"],["Main risk","he goes home to guns and completes it"],["Plan for now","1:1 observation with his belongings secured, a prescreener for the certificate of need, and a call to his wife about the guns"]],
 push:[["“He denies suicidal ideation. How can you hold him?”","I weigh what he did over what he says. A note, a loaded gun and giving things away are preparation, and his wife confirms it. His denial came after he learned he might be kept, and he won't explain the note."],
  ["“Could you send him home if his wife takes the guns?”","Not tonight. He refuses to let the guns go, he's minimizing, and she's the person divorcing him, so she can't be the whole safety plan. If he were open about it, agreed to treatment and the guns were verifiably gone, I'd rethink it."]],
 no:[["dc","His denial doesn't cancel out the note, the gun and the collateral."],["vol","He'd be a candidate if he agreed. Offer it first, but he's refusing."],["obs","A few hours won't change gun access, the losses or his preparation."],["med","His vitals and labs are normal. Watch for alcohol withdrawal wherever he goes."]],
 flip:"If he agrees to admission and can consent, it becomes voluntary.",
 pearl:"When words and behavior disagree, present the behavior."},

{id:3,set:"ED",ic:"🍺",t:"Drunk and threatening suicide",
 call:"“45-year-old, blood alcohol 260, says he'll kill himself. Can psych admit him?”",
 chart:[
  ["👤","Who","45-year-old man with alcohol use disorder. Three similar ED visits this year, each time denying suicidal thoughts once sober. No known attempts."],
  ["📖","Story","Police found him shouting outside a bar at 11 PM: “I'm going to kill myself.” It's now midnight."],
  ["🧠","Exam","Slurred, labile, falls asleep mid-sentence. Can't take part in an interview. Repeats “just let me die,” with no plan given."],
  ["🩺","Medical","Alcohol 260 mg/dL. Glucose normal. No sign of head injury. HR 92, BP 138/84. He had a withdrawal seizure 2 years ago."],
  ["☎️","Collateral","His sister isn't answering. You left a message."]],
 one:[["Who","45-year-old man with alcohol use disorder and a past withdrawal seizure"],["Why he's here","brought by police for suicidal statements while intoxicated, alcohol 260"],["Key findings","slurred and drowsy, so he can't be meaningfully interviewed yet"],["Safety","voicing suicidal thoughts with no plan given, no known attempts, collateral pending"]],
 ans:"obs",
 dispo:[["Disposition","hold him here and reassess when he's clinically sober"],["Because","I can't do a valid suicide assessment while he's this intoxicated"],["Main risk","acting on suicidal thoughts, or going into withdrawal, given his past seizure"],["Plan for now","suicide precautions, withdrawal scoring, thiamine, calls to his sister, and a full reassessment in the morning"]],
 push:[["“He says this every time. Why not just discharge him?”","Past visits don't clear him tonight. Alcohol use disorder and acute intoxication both raise suicide risk, and I haven't been able to assess him. He needs a sober interview before anyone can say he's safe."],
  ["“What number are you waiting for?”","Not a number. I'm waiting for clinical sobriety: clear speech, a steady walk, and able to hold a conversation and plan. With his history he could start withdrawing before he reaches zero, so we're scoring him the whole time."]],
 no:[["dc","You can't clear someone you can't interview."],["vol","He can't consent while this intoxicated."],["inv","Too early to commit to admission. The picture may change completely when he's sober. He can't leave before you reassess him, so follow your site's process if he tries."],["med","No medical reason to admit yet. That changes if withdrawal starts."]],
 flip:"Still suicidal when sober: inpatient. Significant withdrawal: medical admission. Sober, no thoughts, good plan: home with an alcohol treatment referral.",
 pearl:"“Observe and reassess” is a real disposition when you say what you're waiting for and when you'll look again."},

{id:4,set:"ED",ic:"👵",t:"New “psychosis” at 78",
 call:"“78-year-old, new psychosis, seeing bugs. She's medically clear. Needs geri-psych.”",
 chart:[
  ["👤","Who","78-year-old woman with mild memory loss and no psychiatric history. Lives with her daughter."],
  ["📖","Story","Fine 2 days ago. Since yesterday she's been picking at bugs on her blanket, up all night, then sleepy at noon."],
  ["🧠","Exam","Drifts off, then startles awake. Can't say the days of the week backward. Thinks it's 1985. An hour later she's clearer, then confused again."],
  ["🩺","Medical","Temp 100.9 °F, HR 108, BP 104/62. Urinalysis hasn't been sent. No new focal weakness."],
  ["☎️","Collateral","Her daughter has been giving her diphenhydramine for sleep for 3 nights. She says, “This isn't my mom.”"]],
 one:[["Who","78-year-old woman with mild memory loss and no psychiatric history"],["Why she's here","2 days of confusion and seeing bugs"],["Key findings","fluctuating attention and alertness, temp 100.9, HR 108, and 3 nights of diphenhydramine"],["Safety","at risk for falls and pulling lines, with no suicidal or violent statements"]],
 ans:"med",
 dispo:[["Disposition","medical admission for delirium, with C/L following"],["Because","this is sudden, fluctuating inattention with a fever, not a new psychotic disorder"],["Main risk","missing a dangerous cause such as sepsis"],["Plan for now","stop the diphenhydramine, finish the infection and metabolic workup, and use delirium precautions with her daughter at the bedside"]],
 push:[["“She's hallucinating. Why isn't this ours?”","A first psychosis at 78 that starts over 2 days is delirium until proven otherwise. The key finding is attention: she can't do the days backward and she fluctuates. The treatment is finding the cause, and a psych unit can't do that workup."],
  ["“Medicine wants you to start something for the agitation.”","Non-drug steps first: glasses, lights, sleep, family, no restraints if we can help it. If she's in danger, a low dose of an antipsychotic after checking her QTc, short-term. I'd avoid benzodiazepines, because this isn't withdrawal, and anything anticholinergic."]],
 no:[["vol","A psych unit is the wrong place for a febrile patient with delirium, and she can't consent."],["inv","This is a medical emergency, not a psychiatric hold."],["obs","She needs a workup and treatment, not just time."],["dc","Delirium with a fever and a soft blood pressure can't go home."]],
 flip:"Little would. If the full workup is clean and her attention returns but psychosis stays, reconsider a psychiatric cause.",
 pearl:"Test attention every time. “Medically clear” is a claim to check, not a fact."},

{id:5,set:"ED",ic:"🎧",t:"College student hearing a voice",
 call:"“19-year-old, brought in by his parents. Acting strange. Labs are fine.”",
 chart:[
  ["👤","Who","19-year-old college sophomore, no psychiatric history. An uncle has schizophrenia."],
  ["📖","Story","Four months of skipping class and isolating. For 2 weeks a voice has told him his roommate is poisoning him, and to stab him first. Last night he slept with a knife under his pillow."],
  ["🧠","Exam","Flat, long pauses, glances at the corner. “I don't want to hurt anybody. I'm scared I will.” Oriented and attentive. No suicidal thoughts."],
  ["🩺","Medical","Vitals, labs and head CT normal. Urine drug screen negative."],
  ["☎️","Collateral","His parents confirm the decline. He wants help, can explain what admission means, and agrees to stay."]],
 one:[["Who","19-year-old college student with no psychiatric history and an uncle with schizophrenia"],["Why he's here","brought by his parents after 4 months of decline and 2 weeks of hearing a voice"],["Key findings","first-episode psychosis, attentive and oriented, with a negative medical and drug workup"],["Safety","the voice commands him to stab his roommate, and he slept with a knife last night"]],
 ans:"vol",
 dispo:[["Disposition","voluntary inpatient psychiatry"],["Because","he has first-episode psychosis with commands to hurt a specific person, and he took a step by arming himself"],["Main risk","he acts on the voice and hurts his roommate"],["Plan for now","he understands and agrees to admission, so close observation until a bed opens, and I'll offer to start an antipsychotic tonight"]],
 push:[["“He says he doesn't want to hurt anyone. Can't he go home with his parents?”","I believe him, and he's also frightened he can't resist it. Commands, a named target, a knife last night and no treatment yet is too much for his parents to manage. A first episode also deserves a full workup and a supervised start on medication."],
  ["“Does the roommate need to be warned?”","In Tennessee, a threat against an identified person that he's likely to carry out means we protect the roommate and report it. Inpatient admission satisfies the duty to warn. I'd confirm with you and our policy whether we still call police, document it, and make sure the inpatient team reassesses the threat before discharge."]],
 no:[["inv","He agrees and can explain what he's agreeing to. Use the least restrictive option that works."],["obs","Two weeks of command voices won't clear overnight."],["dc","A target, a weapon and untreated psychosis can't be managed at home."],["med","He's attentive with a normal workup, so this isn't delirium."]],
 flip:"If he tries to leave or withdraws consent, he likely meets hold criteria.",
 pearl:"With command voices, always report four things: what it says, who it's about, whether he can resist, and what he's already done."},

{id:6,set:"ED",ic:"⚡",t:"“I've never felt better”",
 call:"“31-year-old, police pulled her over at 110 miles an hour. She's delightful, honestly.”",
 chart:[
  ["👤","Who","31-year-old woman with bipolar I disorder. Stopped lithium 6 weeks ago. One past admission for mania."],
  ["📖","Story","Police stopped her driving 110 mph. She was on her way to buy a hotel. She says traffic laws “don't apply to people on my frequency.”"],
  ["🧠","Exam","Fast, loud, can't be interrupted. Grandiose. Has slept about 6 hours total in 5 nights. No suicidal or homicidal thoughts. No insight. “I'm leaving. I have a closing at nine.”"],
  ["🩺","Medical","HR 102, otherwise normal. Drug screen negative. Pregnancy test pending."],
  ["☎️","Collateral","Her brother says she spent $40,000 this week and left her 4-year-old home alone last night. The child is with him now. She refuses treatment."]],
 one:[["Who","31-year-old woman with bipolar I disorder, off lithium for 6 weeks"],["Why she's here","brought by police after driving 110 miles an hour"],["Key findings","manic: 5 nights of almost no sleep, pressured, grandiose and without insight"],["Safety","not suicidal, but driving dangerously, and she left her 4-year-old alone"]],
 ans:"inv",
 dispo:[["Disposition","involuntary inpatient psychiatry"],["Because","she's acutely manic, refusing treatment, and already putting herself and others in danger"],["Main risk","a crash, or harm to her child"],["Plan for now","a low-stimulation room, pregnancy test before we choose a mood stabilizer, an antipsychotic offered tonight, and a child-safety report per policy"]],
 push:[["“She isn't suicidal or homicidal. What are your grounds?”","Danger doesn't have to be intentional. Tonight she drove 110 and last night she left a 4-year-old alone, both because of mania. She has no insight and refuses care. Tennessee's criteria include being unable to avoid serious injury from specific risks. I'd put those facts, not just the word mania, on the certificate of need."],
  ["“What would you start?”","An antipsychotic first, because it works fast and doesn't wait on labs. Then a mood stabilizer. She's done well on lithium, so I'd check kidney function, thyroid and the pregnancy test. I'd avoid valproate because she could become pregnant."]],
 no:[["vol","Offer it, but she's refusing and is trying to leave."],["dc","She'd drive away manic."],["obs","Mania doesn't settle overnight. It takes days to weeks of treatment."],["med","No medical cause so far. Follow up the pending labs."]],
 flip:"If she accepts admission and can consent, go voluntary.",
 pearl:"For a hold, name the behavior and when it happened. “Manic” is a diagnosis. “Drove 110 tonight” is danger."},

{id:7,set:"CL",ic:"💊",t:"The morning after an overdose",
 call:"“34-year-old, acetaminophen overdose, day 2. She wants to go home. OK to clear?”",
 chart:[
  ["👤","Who","34-year-old woman with depression, stopped sertraline in the fall. One overdose at age 19."],
  ["📖","Story","She took about 40 acetaminophen tablets after her husband left for a 2-day trip. She told no one. He came back early for his laptop and found her."],
  ["🧠","Exam","Quiet, slowed. “I'm embarrassed. It was stupid.” When you ask if she's glad she survived, she takes a long pause: “I guess.” Hopeless, and says her family would be better off."],
  ["🩺","Medical","On IV acetylcysteine. Liver enzymes still rising. Medicine expects 1–2 more days."],
  ["☎️","Collateral","Her husband found a letter to him in her drawer. She agrees to psychiatric admission after you explain why, and can repeat back what it involves."]],
 one:[["Who","34-year-old woman with depression, off sertraline, with one past overdose"],["Why we're consulted","safety evaluation on day 2 after a 40-tablet acetaminophen overdose"],["Key findings","still depressed, hopeless and ambivalent about surviving"],["Safety","planned attempt: she waited until she was alone, wrote a letter, told no one, and was found by chance"]],
 ans:"vol",also:{med:"True for tonight: she still needs acetylcysteine. But your attending is asking where she goes next, so finish the sentence: the floor with a sitter now, then inpatient psych."},
 dispo:[["Disposition","voluntary inpatient psychiatry once she's medically cleared"],["Because","this was a planned, high-intent attempt that failed only by chance, and she's still hopeless"],["Main risk","another attempt, here or soon after she leaves"],["Plan for now","1:1 sitter and a safe room on the floor, medicine finishes acetylcysteine, and C/L sees her every day"]],
 push:[["“She regrets it. Isn't that reassuring?”","Partly. But she's embarrassed more than relieved, and she hesitated when I asked if she's glad to be alive. The planning tells me more: she waited to be alone, wrote a letter and told no one."],
  ["“When can she move to psych?”","When medicine says so: acetylcysteine finished, liver enzymes and INR clearly improving, and eating and drinking. Until then she stays on the floor with a sitter. If she changes her mind and tries to leave, I'd start a hold."]],
 no:[["dc","A planned attempt with ongoing hopelessness isn't safe at home."],["inv","She agrees and understands. Hold it in reserve."]],
 flip:"Withdrawing consent makes it involuntary.",
 pearl:"After an attempt, describe intent with facts: planning, precautions against discovery, what they expected to happen, and how they feel about surviving."},

{id:8,set:"CL",ic:"🦶",t:"He won't let them amputate",
 call:"“67-year-old refusing surgery and trying to leave. He must be depressed. Can you hold him?”",
 chart:[
  ["👤","Who","67-year-old retired mechanic with diabetes. No psychiatric history. Lives with his wife."],
  ["📖","Story","He has a gangrenous toe and bone infection. Surgery recommends amputating it. He says no, and wants to go home."],
  ["🧠","Exam","Alert, attentive, irritated. “They told me it can spread and I could lose the leg or die. I watched my brother go through three amputations. I'd rather have my time at home.” Sleeping and eating well. Enjoys his grandkids. Not suicidal or psychotic."],
  ["🩺","Medical","No fever, vitals stable, on IV antibiotics. Oriented, passes attention testing."],
  ["☎️","Collateral","His wife disagrees with him but says, “That's how he's always been about hospitals.”"]],
 one:[["Who","67-year-old man with diabetes and no psychiatric history"],["Why we're consulted","capacity to refuse a toe amputation for a bone infection, and to leave"],["Key findings","alert and attentive, he explains the diagnosis, the risks including death, and his reasons, which haven't changed"],["Safety","not depressed, suicidal, psychotic or delirious"]],
 ans:"dc",also:{med:"Right if he agrees to stay for IV antibiotics. That's his choice to make, and worth offering. You can't keep him for psychiatric reasons."},
 dispo:[["Disposition","psychiatrically cleared: he has capacity to refuse, and there are no grounds for a psychiatric hold"],["Because","he can state a choice, understand the facts, apply them to himself, and reason in line with his values"],["Main risk","the infection spreads and he loses his leg or dies"],["What makes it safer","medicine offers the best alternative he'll accept: antibiotics, wound care, close follow-up, and an open door to come back"]],
 push:[["“He's going to die from this. How does he have capacity?”","Capacity is about how he decides, not whether we agree. He told me he could lose the leg or die, he knows that applies to him, and his reason fits how he's lived. A risky choice means I test carefully, not that he fails."],
  ["“Couldn't this be depression?”","I looked for it. He's sleeping, eating, enjoying his grandkids and wants more time, not less. Even if he were depressed, I'd need to show it was distorting this decision. I'd offer to recheck if anything changes, because capacity is specific to the decision and the moment."]],
 no:[["inv","A psychiatric hold isn't for forcing medical treatment, and he has no psychiatric illness driving this."],["vol","He has no condition that inpatient psychiatry would treat."]],
 flip:"Confusion, sepsis, or an inability to describe the risks. Then reassess capacity, and look for a surrogate if he's lost it.",
 pearl:"Capacity in four words: choice, understanding, appreciation, reasoning."},

{id:9,set:"CL",ic:"🐜",img:"img/hospital.jpg",t:"Day 3 after surgery, swatting at the air",
 call:"“44-year-old, post-op day 3, acting psychotic. Can we get him to psych?”",
 chart:[
  ["👤","Who","44-year-old man, 3 days after surgery for a broken leg. No psychiatric history."],
  ["📖","Story","Anxious and shaky yesterday. Tonight he's shouting at ants on the wall and trying to climb out of bed."],
  ["🧠","Exam","Sweating, coarse tremor, disoriented. Can't follow a conversation. Sees insects."],
  ["🩺","Medical","Temp 101.1 °F, HR 128, BP 172/104. He was given haloperidol an hour ago and it didn't help."],
  ["☎️","Collateral","His admission note says “social drinker.” His girlfriend says it's a fifth of vodka a day, and he's had “the shakes” before."]],
 one:[["Who","44-year-old man, day 3 after leg surgery, who drinks a fifth of vodka a day"],["Why we're consulted","new agitation and seeing insects"],["Key findings","tremor, sweating and disorientation, with temp 101.1, HR 128 and BP 172/104"],["Safety","trying to climb out of bed, in alcohol withdrawal delirium, which can kill him"]],
 ans:"med",
 dispo:[["Disposition","stay medical, and move up to step-down or ICU tonight"],["Because","this is alcohol withdrawal delirium, a medical emergency, not a psychotic disorder"],["Main risk","seizure, arrhythmia or death"],["Plan for now","IV benzodiazepines or phenobarbital per protocol, thiamine, fluids and electrolytes, a sitter, and a workup for infection, with C/L following"]],
 push:[["“Why not just give more haloperidol?”","It doesn't treat withdrawal, and it can lower the seizure threshold and prolong the QTc. He needs a benzodiazepine or phenobarbital. An antipsychotic is only an add-on once he's covered."],
  ["“He's febrile after surgery. Are you sure it's withdrawal?”","The timing, tremor, sweating and vitals fit, and his girlfriend confirms heavy daily drinking. But withdrawal doesn't rule out infection, so I'd treat it now and still ask medicine to look for sepsis, a clot and electrolyte problems."]],
 no:[["vol","He can't consent, and a psych unit can't manage this."],["inv","A psychiatric hold sends him away from the care he needs."],["dc","Untreated, this can be fatal."]],
 flip:"Once he's clear and stable, the next step is alcohol treatment and relapse-prevention medication.",
 pearl:"New hallucinations on hospital day 2–4: ask someone who lives with them about alcohol and pills."},

{id:10,set:"ED",ic:"🧥",img:"img/calm.jpg",t:"Hears voices, needs a place to stay",
 call:"“38-year-old with schizophrenia, hearing voices. He needs admission, right?”",
 chart:[
  ["👤","Who","38-year-old man with schizophrenia, staying in a shelter. An ACT team sees him twice a week."],
  ["📖","Story","He walked in because the shelter was full and it's cold. He ran out of olanzapine 4 days ago."],
  ["🧠","Exam","Calm, clean, eating a sandwich. He hears murmuring voices, as he has for 15 years: “They're just noise.” No commands. No suicidal or homicidal thoughts. Organized, and can say how he'd get food, meds and help."],
  ["🩺","Medical","Vitals and glucose normal. Sober."],
  ["☎️","Collateral","His ACT nurse says this is his baseline. She can meet him at 9 AM with his medicine. Social work found a shelter bed for tonight."]],
 one:[["Who","38-year-old man with schizophrenia, followed by an ACT team"],["Why he's here","he needed shelter, and has been out of olanzapine for 4 days"],["Key findings","chronic voices at baseline with no commands, organized and calm"],["Safety","no suicidal or homicidal thoughts, and he can care for himself"]],
 ans:"dc",also:{obs:"Defensible if no shelter bed or ACT visit could be arranged tonight."},
 dispo:[["Disposition","discharge to the shelter bed with ACT follow-up"],["Because","he's at his psychiatric baseline, organized and not a danger to himself or others"],["Main risk","relapse if he stays off olanzapine"],["What makes it safe","a dose tonight, a bed tonight, and his ACT nurse meets him at 9 AM with his medicine"]],
 push:[["“He's actively hallucinating and you're sending him out?”","The voices are chronic, not commanding and unchanged for 15 years, and his ACT nurse confirms it. What changed is housing and 4 missed days of medicine. I can fix both tonight without a hospital bed."],
  ["“What if he doesn't show up at 9?”","His ACT team goes out and looks for him, which is why this plan holds. I'd give them the shelter's address, give him tonight's dose here, and tell him to come back for commands, suicidal thoughts, or if he can't get his medicine."]],
 no:[["vol","Homelessness needs a social plan. His symptoms are at baseline."],["inv","He isn't dangerous and can meet his basic needs."],["med","No medical problem to admit for."]],
 flip:"New commands, disorganization, not eating, or his ACT team saying “this is not him.”",
 pearl:"Compare to baseline, not to “no symptoms.” One call to the outpatient team can decide the case."},

{id:11,set:"ED",ic:"🍼",t:"Ten days after the baby",
 call:"“29-year-old, postpartum, not sleeping. Probably baby blues. Quick look?”",
 chart:[
  ["👤","Who","29-year-old woman, 10 days after her first delivery. Her mother has bipolar disorder."],
  ["📖","Story","Barely slept in 4 nights, even when the baby sleeps. She told her husband the baby was “switched” and that she has to “send him back.”"],
  ["🧠","Exam","Perplexed, restless, mood shifting by the minute. Clear for a while, then lost in thought. Says she hears a voice through the baby monitor, but won't tell you what it says."],
  ["🩺","Medical","Vitals normal, no fever. Labs pending."],
  ["☎️","Collateral","Her husband found her standing over the crib at 3 AM holding a pillow. She's refusing to stay: “I'm not sick. I need to get to the baby.”"]],
 one:[["Who","29-year-old woman, 10 days postpartum, whose mother has bipolar disorder"],["Why she's here","4 nights without sleep and strange statements about her baby"],["Key findings","perplexed, with shifting mood, a delusion that the baby was switched, and hearing a voice"],["Safety","found over the crib with a pillow, talks of “sending him back,” and is refusing care"]],
 ans:"inv",
 dispo:[["Disposition","involuntary inpatient psychiatry"],["Because","this is postpartum psychosis, a psychiatric emergency, and she's refusing treatment"],["Main risk","harm to the baby or suicide"],["Plan for now","1:1 observation, no unsupervised contact with the baby, finish the medical workup, and start treatment tonight"]],
 push:[["“She never said she'd hurt the baby.”","She doesn't have to. She believes the baby isn't hers, wants to send him back, won't say what the voice tells her, and was over the crib with a pillow. Symptoms can also swing within the hour, so one calm interview doesn't clear her."],
  ["“How is this different from postpartum depression?”","Speed and psychosis. This came on within days of delivery with confusion, no need for sleep, and delusions about the baby. It's strongly linked to bipolar disorder, so I wouldn't give an antidepressant alone. I'd think of an antipsychotic, lithium and ECT, and ask about breastfeeding."]],
 no:[["dc","Even with a devoted husband, this risk can't be watched safely at home."],["vol","Offer it, but she's refusing and lacks insight."],["obs","It can worsen fast. She needs treatment, not time."],["med","Complete the workup, but psychiatric admission is where she's headed unless it finds a cause."]],
 flip:"A fever, abnormal labs, seizure or new neurologic sign would send her to medicine first.",
 pearl:"Baby blues don't include delusions. Always ask directly about thoughts of harming the baby."},

{id:12,set:"ED",ic:"👀",img:"img/distressed.jpg",t:"“They're in the walls”",
 call:"“36-year-old, paranoid, meth on board. Does he need inpatient?”",
 chart:[
  ["👤","Who","36-year-old man with methamphetamine use disorder. No psychotic episodes when sober, by history."],
  ["📖","Story","He called 911 because people were “in the walls.” He's been awake 3 days and last used this morning."],
  ["🧠","Exam","Scanning the room, suspicious, picking at his skin. Oriented and attentive. Denies suicidal or homicidal thoughts. No weapon and no one he blames. Accepted lorazepam and is getting sleepy."],
  ["🩺","Medical","HR 118 on arrival, now 98. Temp 99.1 °F. ECG and CK fine."],
  ["☎️","Collateral","His brother says this happens after binges and clears in a day or two. He can pick him up tomorrow."]],
 one:[["Who","36-year-old man with methamphetamine use disorder"],["Why he's here","called 911 believing people were in his walls, after 3 days awake and using"],["Key findings","paranoid but oriented and attentive, with vitals settling after lorazepam"],["Safety","no suicidal or homicidal thoughts, no weapon and no target"]],
 ans:"obs",
 dispo:[["Disposition","observe overnight and reassess after he sleeps"],["Because","this is most likely methamphetamine-induced and should improve as it wears off"],["Main risk","acting on his paranoia, or low mood and suicidal thoughts as he crashes"],["Plan for now","a quiet room, monitoring, repeat vitals, and a full reassessment in the morning, then home with his brother and a treatment referral if he's clear"]],
 push:[["“He's floridly psychotic. Why not admit him now?”","The cause is known and likely to pass. His brother describes the same pattern, clearing in a day or two. He's calm, taking medicine and has no target. If he's still psychotic after sleep and a day or so without meth, I'd change to inpatient."],
  ["“So why not send him home with his brother now?”","He's still paranoid and just had lorazepam, and I can't yet assess the crash, when suicidal thoughts can show up. His brother is also not available until tomorrow. Morning is safer and gives me a real interview."]],
 no:[["vol","Reasonable later if it doesn't clear. Too soon now."],["inv","No danger or target, and he's cooperating."],["dc","Still paranoid, just sedated, and no one home until tomorrow."],["med","His vitals are settling and CK and ECG are fine. A high fever, rigidity or a rising CK would change that."]],
 flip:"Psychosis that outlasts the drug, new suicidal thoughts in the crash, or a threat toward someone.",
 pearl:"End every “observe” with three things: what I'm waiting for, when I'll recheck, and what I'll do each way."}
];

/* ---------- SPEED DRILL: read it, call it. s = stem, a = disposition, say = the sentence to say ---------- */
const FAST=[
 {s:"72-year-old widower, severely depressed. He's stopped eating because “my insides have rotted.” Lost 20 lb. Medically stable, and agrees to come in.",a:"vol",say:"Voluntary inpatient psychiatry, because he has psychotic depression and has stopped eating. I'd raise ECT early."},
 {s:"23-year-old on haloperidol for 5 days. Mute and rigid, temp 102.9 °F, CK 8,200.",a:"med",say:"Medical admission, likely ICU, because this is NMS until proven otherwise. Stop the haloperidol now."},
 {s:"30-year-old, panic attack at work. ECG and labs normal. No suicidal thoughts. Feels better and has a PCP visit Thursday.",a:"dc",say:"Discharge home, because this was a panic attack with a clean workup and no safety concerns. Follow-up is Thursday."},
 {s:"41-year-old in custody of police, alcohol 310, says “I'll jump off the bridge,” then falls asleep.",a:"obs",say:"Observe until he's clinically sober, because I can't assess suicide risk while he's intoxicated. Then a full reassessment."},
 {s:"50-year-old with schizophrenia, off medicine for months. Hasn't eaten in 4 days because the food is poisoned. Dehydrated but stable after fluids. Refuses everything.",a:"inv",say:"Involuntary inpatient psychiatry, because his psychosis keeps him from eating and he's refusing care. He can't meet his basic needs."},
 {s:"26-year-old took “a handful” of amitriptyline an hour ago. Sleepy, HR 130, wide QRS on ECG. Says he wants to die.",a:"med",say:"Medical admission to the ICU, because a tricyclic overdose with a wide QRS can kill him. Sitter now, psychiatric disposition later."},
 {s:"35-year-old mother with depression. Suicidal thoughts for a week with a plan to overdose tonight. Scared of herself, and asks to be admitted.",a:"vol",say:"Voluntary inpatient psychiatry, because she has a plan and intent for tonight, and she's asking for help."},
 {s:"28-year-old with borderline personality disorder. Chronic thoughts at baseline, no intent. Fight with her mom has settled. Therapist can see her tomorrow.",a:"dc",say:"Discharge with a safety plan, because her acute risk is back at baseline and she's seen tomorrow."},
 {s:"33-year-old, manic and barely sleeping, says he bought a gun to shoot his ex-wife and knows where she works. Refuses to stay.",a:"inv",say:"Involuntary admission, because he has a target, a weapon and a plan while manic, and he's refusing. We also have a duty to protect her."},
 {s:"60-year-old, sudden confusion and nonsense speech since this morning. Right arm drifts down. The nurse says “psych patient.”",a:"med",say:"This is medical: a possible stroke. Activate the stroke team now, and psychiatry can follow."},
 {s:"22-year-old took LSD at a concert and thinks the lights are talking. Vitals normal, no danger, a sober friend is with her.",a:"obs",say:"Observe in a quiet room, because this should clear in hours. If she's back to normal, home with her friend."},
 {s:"47-year-old with bipolar disorder: depressed, can't stop thinking about hanging, bought rope. Agrees to admission and understands it.",a:"vol",say:"Voluntary inpatient psychiatry, because he has a plan and bought the means. Watch him 1:1 until there's a bed."},
 {s:"55-year-old jumped the curb on purpose “to end it.” No serious injuries, sober. Now says, “It was an accident, let me go,” though he told the medic otherwise.",a:"inv",say:"Involuntary admission, because he made an attempt tonight, he's now minimizing it, and he's refusing care."},
 {s:"70-year-old on lithium started ibuprofen last week. Coarse tremor, vomiting, stumbling, confused.",a:"med",say:"Medical admission for lithium toxicity. Stop both drugs, get a level and kidney function, give fluids, and call about dialysis."},
 {s:"25-year-old, first argument with his fiancée, texted “I'm done.” He meant the relationship. No psychiatric history, no suicidal thoughts. She confirms, and he's future-focused.",a:"dc",say:"Discharge home, because there's no suicidal intent and his fiancée confirms the story. He gets return precautions and 988."},
 {s:"39-year-old, new in town, vague suicidal thoughts after losing housing today. No plan. Exhausted, tearful, no collateral yet at 2 AM.",a:"obs",say:"Observe overnight, because she's in crisis and I don't have collateral. I'll reassess in the morning with social work."}
];

/* ---------- THE METHOD ---------- */
const STEPS=[
 {k:"med",q:"Could this be medical?",d:"Confusion, fever, abnormal vitals, overdose or withdrawal",go:"Medical admission"},
 {k:"obs",q:"Will hours change the picture?",d:"Drunk, high, exhausted, or waiting on collateral",go:"Observe and reassess"},
 {k:"inv",q:"Is there danger a home plan can't hold?",d:"Intent, a plan, an attempt, commands, or can't meet basic needs",go:"Inpatient. Agrees and can consent: voluntary. Refuses and meets Tennessee's criteria: involuntary"},
 {k:"dc",q:"None of those?",d:"Risk at baseline, and a specific plan for tonight and tomorrow",go:"Discharge with a plan"}];

/* ---------- MODEL ANSWERS AS SPOKEN: id → [one-liner, disposition]. Written to be said aloud, so keep them natural. ---------- */
const SAY={
1:["This is a 24-year-old woman with borderline personality disorder, in DBT, brought in by her roommate after superficial cutting. The trigger was a breakup tonight. She's calm and sober now, and her passive thoughts of death are at her baseline. No plan, no intent, no past suicide attempts.",
   "My disposition is discharge with a safety plan, because her acute risk is back at baseline and she has no plan or intent. The main risk is more self-harm tonight. What makes it safe is that her roommate is staying and locking up the blades and pills, and she sees her therapist at 2 tomorrow."],
2:["This is a 58-year-old man with no psychiatric history, brought in after his wife found a goodbye note and a loaded handgun. He recently lost his job and she's filed for divorce. He's guarded, not sleeping and drinking nightly. He denies suicidal thoughts, but he won't let anyone remove the guns.",
   "My disposition is involuntary inpatient psychiatry, because he prepared for suicide and he's refusing admission. The main risk is that he goes home to those guns and kills himself. For now he's on 1:1, and we need a prescreener for the first certificate of need."],
3:["This is a 45-year-old man with alcohol use disorder and a past withdrawal seizure, brought in by police for suicidal statements. His alcohol level is 260. He's slurring and falling asleep, so I can't get a real interview yet. No plan given, no known attempts, and I'm waiting to hear from his sister.",
   "My disposition is to observe him and reassess when he's clinically sober, because I can't assess suicide risk while he's this intoxicated. The main risks are self-harm and withdrawal. Until then he's on suicide precautions and withdrawal scoring, and I'll see him again in the morning."],
4:["This is a 78-year-old woman with mild memory loss and no psychiatric history, here with 2 days of confusion and seeing bugs. Her attention fluctuates, she has a temp of 100.9 and a heart rate of 108, and she's had 3 nights of diphenhydramine. She's not suicidal or violent, but she's a fall risk.",
   "My disposition is medical admission with C/L following, because this is delirium, not a new psychotic disorder. The main risk is missing something dangerous, like sepsis. I'd stop the diphenhydramine, finish the workup, and keep her daughter at the bedside."],
5:["This is a 19-year-old college student with no psychiatric history, brought in by his parents with 4 months of decline and 2 weeks of hearing a voice. He's attentive, and his medical and drug workup is negative. The voice tells him to stab his roommate, and last night he slept with a knife.",
   "My disposition is voluntary inpatient psychiatry, because this is first-episode psychosis with commands to hurt a specific person. The main risk is that he acts on the voice. He understands and agrees to admission, so I'll keep him on close observation until there's a bed and offer an antipsychotic tonight."],
6:["This is a 31-year-old woman with bipolar I disorder, off lithium for 6 weeks, brought in by police for driving 110 miles an hour. She's manic: almost no sleep in 5 nights, pressured, grandiose, no insight. She isn't suicidal, but last night she left her 4-year-old home alone.",
   "My disposition is involuntary inpatient psychiatry, because she's manic, she's already put herself and others in danger, and she's refusing treatment. The main risk is a crash or harm to her child. For now, a quiet room, an antipsychotic offered tonight, and a pregnancy test before we pick a mood stabilizer."],
7:["This is a 34-year-old woman with depression and one past overdose. We were consulted on day 2 after she took about 40 acetaminophen tablets. It was planned: she waited until she was alone, wrote a letter, told no one, and was found by chance. She's still hopeless and unsure she's glad to be alive.",
   "My disposition is voluntary inpatient psychiatry once she's medically cleared, because this was a high-intent attempt and she's still hopeless. The main risk is another attempt. Until then she stays on the floor with a 1:1 sitter, and we'll see her every day."],
8:["This is a 67-year-old man with diabetes and no psychiatric history. We were asked about his capacity to refuse a toe amputation and leave. He's alert and attentive. He can explain the infection, that he could lose the leg or die, and why he'd still rather be home. He isn't depressed, suicidal, psychotic or delirious.",
   "My disposition is psychiatrically cleared, because he has capacity to make this decision and there are no grounds for a hold. The main risk is that the infection spreads. To make that safer, I'd ask medicine to offer the best plan he'll accept: antibiotics, wound care, close follow-up, and an open door to come back."],
9:["This is a 44-year-old man, 3 days after leg surgery, with new agitation and seeing insects. His girlfriend says he drinks a fifth of vodka a day. He's tremulous, sweating and disoriented, with a temp of 101.1, heart rate of 128 and pressure of 172 over 104.",
   "My disposition is that he stays medical and moves to step-down or the ICU tonight, because this is alcohol withdrawal delirium. The main risk is a seizure, an arrhythmia or death. He needs IV benzodiazepines or phenobarbital, thiamine, a sitter and an infection workup, and we'll follow."],
10:["This is a 38-year-old man with schizophrenia and an ACT team who came in because the shelter was full. He's been out of olanzapine for 4 days. His voices are chronic, with no commands, and he's calm and organized. No suicidal or homicidal thoughts, and he can care for himself.",
   "My disposition is discharge to a shelter bed with ACT follow-up, because he's at his baseline and isn't a danger to himself or others. The main risk is relapse if he stays off olanzapine. What makes it safe is a dose tonight, a bed tonight, and his ACT nurse meeting him at 9."],
11:["This is a 29-year-old woman, 10 days postpartum, whose mother has bipolar disorder. She's barely slept in 4 nights. She's perplexed, hearing a voice, and believes her baby was switched. Her husband found her over the crib with a pillow, and she's refusing to stay.",
   "My disposition is involuntary inpatient psychiatry, because this is postpartum psychosis and she's refusing care. The main risk is harm to the baby or suicide. For now she's on 1:1 with no unsupervised time with the baby, and I want treatment started tonight."],
12:["This is a 36-year-old man with methamphetamine use disorder who called 911 because he thought people were in his walls. He's been up 3 days and last used this morning. He's paranoid but oriented, and his vitals are settling after lorazepam. No suicidal or homicidal thoughts, no weapon, no target.",
   "My disposition is to observe overnight and reassess after he sleeps, because this looks meth-induced and should clear. The main risk is that he acts on the paranoia, or gets suicidal as he crashes. If he's clear in the morning, he goes home with his brother and a treatment referral. If not, I'd admit him."]};

/* ---------- TENNESSEE. Sources: TDMHSAS form MH-5542 (Summer 2024), TDMHSAS memo of June 20, 2024,
   Tenn. Code Ann. 33-1-101, 33-3-206, 33-6-206/207, 33-6-402, 33-6-403, 33-6-407, 33-6-413, 33-6-501. Read 2026-12-25. ---------- */
const TN={
 test:[["A mental illness","Alcohol or drug dependence counts. Intellectual or developmental disability alone doesn't."],
  ["Imminent, substantial likelihood of serious harm","Because of that illness, and likely to happen without involuntary treatment. See the four ways below."],
  ["Needs care or treatment","For that illness."],
  ["Nothing less drastic will work","Name each option you considered and why it isn't enough."]],
 harm:["Threatened or attempted suicide or serious self-harm","Threatened or attempted homicide or other violence","Put others in reasonable fear of violence and serious physical harm","Can't avoid severe impairment or injury from specific risks"],
 /* what you'd document for each involuntary case, in the order of TN.test */
 con:{2:["Severe depression is likely: not sleeping, 12 lb weight loss, two major losses, drinking nightly.","Prepared to kill himself: goodbye note, loaded handgun on the desk, gave away his watch. More guns at home, and he won't let anyone remove them.","Needs a full evaluation, treatment and suicide precautions.","Home with his wife: he won't give up the guns. Voluntary admission: offered, refused. Crisis unit or outpatient care: he denies there's a problem."],
  6:["Bipolar I disorder, manic, off lithium for 6 weeks: about 6 hours of sleep in 5 nights, grandiose, no insight.","Drove 110 mph tonight and left her 4-year-old alone last night. She can't avoid serious injury from these specific risks.","Needs medication and a supervised setting to bring the mania down.","Voluntary admission: offered, refused. Home with her brother: he can't stop her from driving. Outpatient care: she stopped treatment and says she's leaving."],
  11:["Postpartum psychosis at day 10: believes her baby was switched, hears a voice, perplexed, 4 nights with little sleep.","Found over the crib with a pillow at 3 AM and says she must “send him back.” Her husband reasonably fears for the baby.","Needs urgent treatment, monitoring and a medical workup.","Home with her husband: he can't watch her every minute. Voluntary admission: offered, refused. Outpatient care: too slow for an emergency."]}};
