/* ============================================================================
   POST-LOSS ARTICLE BODIES — the real texts.
   Written 2026-07-30 in the platform's grief-support voice: validating,
   concrete, unhurried. Short sentences. No clichés ("everything happens for
   a reason" is banned), no toxic positivity, no clinical jargon. Italic is
   the only emphasis. Every article ends with a way forward, never a dead end.
   These are first drafts for review by a grief professional before launch.

   Shape: PA_ARTICLES["<title>"] = { dek, minutes, sections: [
     { p: "…" } | { h2: "…" } | { steps: [{t,d}] } |
     { callout: { tint, title, line } } | { cta: [{label, href, quiet}] } ] }
   ========================================================================= */
window.PA_ARTICLES = {

"A 2-minute grounding exercise you can do anywhere": {
  dek: "When everything feels like too much, your body needs a way back to now. This takes two minutes, and no one around you will notice.",
  minutes: 3,
  sections: [
    { p: "Grief lives in the body as much as in the mind. A racing heart, shallow breath, the feeling of being somewhere far away — these are normal responses to a loss that is anything but normal. Grounding is a way of telling your body: <em>right now, in this moment, I am safe.</em>" },
    { h2: "The exercise" },
    { steps: [
      { t: "Feel what is under you", d: "Sit or stand still. Notice the weight of your body on the chair, your feet on the floor. Press down gently. The ground is holding you." },
      { t: "Breathe out longer than in", d: "Breathe in for four counts. Breathe out for six. The longer exhale is what signals your nervous system to slow down. Repeat five times." },
      { t: "Name five things you can see", d: "Quietly, to yourself. Then four things you can touch, three you can hear, two you can smell, one you can taste. You have just walked your attention back to now." }
    ]},
    { callout: { tint: "sage", title: "You're not alone", line: "If the feeling of overwhelm does not ease, talking to someone helps more than any exercise." } },
    { h2: "When to reach for more" },
    { p: "Grounding is first aid, not treatment. If most days feel unmanageable, or if weeks pass without any lighter moments, that is a reason to talk to a professional — not a sign of weakness." },
    { cta: [ { label: "Call the 24/7 helpline", href: "tel:+1800273825" },
             { label: "Find a grief counselor", href: "post-loss-directory.html?cat=emotional", quiet: true } ] }
  ]
},

"How to calm your nervous system in moments of shock": {
  dek: "Shock has a purpose — it slows the world down while your mind catches up. Here is how to steady yourself, minute by minute.",
  minutes: 3,
  sections: [
    { p: "In the first hours after terrible news, many people describe the same things: the room feels unreal, sounds come from far away, your own voice doesn't sound like yours. This is not something going wrong with you. It is your nervous system protecting you — taking in only as much as you can hold." },
    { p: "You do not need to fight this state. You only need to keep your body steady while it passes. It will pass, in waves, and each wave is survivable." },
    { h2: "Minute by minute" },
    { steps: [
      { t: "Get warm", d: "Shock makes the body cold. A blanket, a coat, warm hands around a cup — warmth is not a small thing right now, it is a signal of safety your body understands without words." },
      { t: "Drink water, in small sips", d: "You will not feel thirsty. Drink anyway. Dehydration deepens the fog, and the act of sipping slowly is itself steadying." },
      { t: "Let someone stay near you", d: "You do not have to talk. Another calm body in the room regulates yours — this is biology, not weakness. If no one is with you, call someone and simply stay on the line." },
      { t: "Do not make big decisions yet", d: "Nothing except immediate care needs to be decided in the first hours. If someone presses you to decide, it is always all right to say: <em>not today.</em>" }
    ]},
    { callout: { tint: "blush", title: "If your heart is racing", line: "Place one hand on your chest, breathe out slowly through your mouth, and count backwards from twenty. If chest pain persists or worsens, call emergency services — grief is heavy, but pain that frightens you deserves a doctor." } },
    { p: "Shock loosens its grip on its own schedule, usually over days. When it does, feelings arrive. That is the next stage, not a setback." }
  ]
},

"What your body is going through right now": {
  dek: "The fog, the heaviness, the aching — grief is physical. Understanding why makes it less frightening.",
  minutes: 4,
  sections: [
    { p: "People expect grief to be an emotion. Then it arrives, and it turns out to be exhaustion that sleep doesn't fix, a chest that physically aches, a brain that loses keys and words and whole hours. If you have wondered <em>what is wrong with me</em> — nothing is wrong with you. This is what loss does to a body." },
    { h2: "What is normal in the first weeks" },
    { steps: [
      { t: "Bone-deep tiredness", d: "Grieving is work your body does around the clock, even in sleep. Treat yourself as you would someone recovering from surgery: lower the bar, rest without earning it." },
      { t: "Brain fog and lost time", d: "Forgetting appointments, rereading the same sentence, driving somewhere and not remembering the road. Attention is being used elsewhere. Write things down and let lists carry what your memory cannot." },
      { t: "A heavy or aching chest", d: "The term 'heartache' is not a metaphor. Stress hormones affect the heart and muscles. Gentle movement — a short walk, stretching — helps more than lying still all day." },
      { t: "Appetite and sleep out of order", d: "Eat small amounts regularly rather than aiming for proper meals. For sleep, keep one fixed anchor: the same waking time every day steadies the whole system faster than chasing bedtime." }
    ]},
    { callout: { tint: "sage", title: "One thing today", line: "Water, one real meal, ten minutes outside. On the hardest days, these three are enough. Everything else can wait." } },
    { h2: "When the body needs a doctor" },
    { p: "See a doctor if you have chest pain that frightens you, if you are losing weight quickly, or if sleep has been nearly impossible for more than two weeks. Grief and illness can overlap — checking is self-respect, not overreaction." }
  ]
},

"When grief feels like too much": {
  dek: "Waves come without warning. You do not have to stop them — only to know that they pass, and what helps while they do.",
  minutes: 3,
  sections: [
    { p: "Grief does not move in stages that finish. It moves in waves. A song, a smell, a Tuesday afternoon — and suddenly it is as fresh as the first day. People often say: <em>I thought I was doing better, and now this.</em> The wave is not proof you are back at the beginning. It is how grief moves." },
    { h2: "While the wave is here" },
    { steps: [
      { t: "Stop arguing with it", d: "The fastest way through a wave is not resistance. If you can, stop what you are doing for a few minutes. Close a door. Let it be as big as it is." },
      { t: "Put a hand where it hurts", d: "Chest, stomach, throat. Warm pressure from your own hand lowers the alarm. It sounds too simple to work. It works." },
      { t: "Give it a container", d: "Tears, writing a few sentences, saying their name out loud, going somewhere you can be unobserved. A wave that is allowed somewhere to go recedes sooner than one that is held in." },
      { t: "Afterwards, be ordinary", d: "Make tea. Wash your face. Answer one message. Small ordinary acts tell your body the wave has passed and it is safe to stand down." }
    ]},
    { callout: { tint: "blush", title: "If the waves never recede", line: "If it has been months and the intensity is not softening at all, or thoughts of not wanting to be here appear — reach out today. That weight is not meant to be carried alone." } },
    { cta: [ { label: "Call the 24/7 helpline", href: "tel:+1800273825" } ] }
  ]
},

"Simple breathing techniques for immediate relief": {
  dek: "Three quiet practices your body already knows. Two minutes is enough to begin.",
  minutes: 2,
  sections: [
    { p: "Breath is the only part of the stress response you can steer directly. You cannot decide to slow your heart — but slow the breath, and the heart follows. These three techniques need no experience, no quiet room, and no one will notice you doing them." },
    { h2: "Choose one" },
    { steps: [
      { t: "The long exhale — for right now", d: "In through the nose for four, out through the mouth for six, as if cooling soup. Ten breaths. The exhale is the brake pedal; the count keeps your mind employed." },
      { t: "Box breathing — for spinning thoughts", d: "In for four, hold for four, out for four, hold for four. Trace a square with your finger on your knee as you go. Two minutes." },
      { t: "One hand on the chest — for falling asleep", d: "Lying down, one hand on your chest, one on your belly. Breathe so only the lower hand rises. This is how the body breathes when it already feels safe — you are reminding it." }
    ]},
    { callout: { tint: "sage", title: "It is normal to cry", line: "Slowing down often lets held-back feelings through. That is the exercise working, not failing." } },
    { p: "If you would rather be guided, the two-minute breathing pause does the counting for you." },
    { cta: [ { label: "Start the guided pause", href: "post-loss-meditation.html" } ] }
  ]
},

"Losing your partner means losing your everyday life": {
  dek: "The empty chair, the quiet kitchen. Rebuilding the small rituals of a shared life, at your own pace.",
  minutes: 5,
  sections: [
    { p: "When a partner dies, people around you grieve the person. You grieve the person — and also the life. The sound of them coming home. Who made the coffee and who locked the door. The half of every decision they carried. Losing an everyday is its own loss, and it deserves its own grieving." },
    { h2: "The hardest hours are the ordinary ones" },
    { p: "Most people are not brought down by anniversaries — those they see coming. It is 6 p.m. on a weekday, the hour you used to talk about nothing. Knowing your hard hours lets you plan for them: a phone call scheduled at that time, a walk, a different room, the radio on. Not to erase the hour — to keep company with it." },
    { h2: "Rebuilding, one ritual at a time" },
    { steps: [
      { t: "Keep some rituals deliberately", d: "If Sunday breakfast was yours together, you may keep it — same table, their cup out or put away, your choice. Continuity is allowed. It is not 'refusing to move on'; it is carrying what was good." },
      { t: "Change some deliberately", d: "Some rituals hurt too much to keep. Move the furniture, shop at a different store, sleep on the other side. Changing them is allowed too. You are not erasing anyone." },
      { t: "Take over their tasks slowly, with help", d: "The finances they handled, the garden they kept — each one is both a task and a wound. Take one per week, not all at once, and let someone show you the parts you never had to learn." },
      { t: "Answer the question of the rings and the clothes in your own time", d: "There is no deadline. Anyone who says 'it's been long enough' is describing their comfort, not your grief." }
    ]},
    { callout: { tint: "blush", title: "Eating alone is the hardest table", line: "Many widowed people quietly stop cooking. If proper meals feel pointless, aim smaller: something warm, once a day, sitting down. It counts." } },
    { p: "A shared life does not end all at once — it ends in a thousand small places, and it is rebuilt the same way. Slowly. Yours." }
  ]
},

"First Steps After a Death: A Calm Checklist": {
  dek: "One thing at a time, in the right order. A calm list for the days when thinking feels hard.",
  minutes: 6,
  sections: [
    { p: "In the first days you will be asked to do practical things while feeling least able to do them. This list holds the order so you don't have to. Everything here can be done slowly, and almost everything can be shared with someone who asks <em>how can I help.</em>" },
    { h2: "First 24 hours" },
    { steps: [
      { t: "Get the medical certificate of death", d: "Issued by the doctor, hospital or emergency services attending the death. Nothing official can move without it — it is the first document, and the only truly urgent one." },
      { t: "Tell the people closest first — then delegate the rest", d: "Choose one person and ask them to spread the word further. You should not have to say the same sentence twenty times. This is the single best task to give away." },
      { t: "Choose a funeral home, without rushing", d: "You may call more than one and ask prices — it is not disrespectful, and reputable homes expect it. Check first whether wishes or a prepaid plan exist in the person's records." }
    ]},
    { h2: "First week" },
    { steps: [
      { t: "Register the death and get official copies", d: "At the civil registry of the municipality where the death occurred. Ask for at least five original death certificates — the bank, the employer, the insurer, the notary and the pension office will each want their own." },
      { t: "Notify the employer or pension office", d: "The employer settles final salary and unused leave with the heirs. If a pension was being paid, notify promptly — overpaid months are reclaimed later, which is a hard letter to receive." },
      { t: "Secure the home, the pets, the mail", d: "If they lived alone: lock up, take the mail, care for pets, empty the fridge. Ask a neighbour to keep an eye. Small things, best handed to a helper." }
    ]},
    { h2: "Can wait — despite what anyone says" },
    { p: "Banks, inheritance, the belongings, the online accounts, most subscriptions. Note them, then set them down. In most countries the inheritance process allows months, not days. Anyone pressing you for signatures in week one can be told: <em>after the funeral.</em>" },
    { callout: { tint: "sand", title: "Take a witness to offices", line: "A second person at the registry or the bank remembers what was said, holds the folder, and stands in the queue while you sit. Bureaucracy is easier as a pair." } },
    { cta: [ { label: "Add these steps to a Care Plan", href: "post-loss.html" } ] }
  ]
},

"Understanding Death Certificates and Registration": {
  dek: "Which documents you will need, how many originals to ask for, and who will ask you for them.",
  minutes: 5,
  sections: [
    { p: "The death certificate is the key that opens every door that must now be opened — and closes every account that must be closed. Getting this one document right, in the right quantity, saves weeks of repeat visits." },
    { h2: "The two documents, in order" },
    { steps: [
      { t: "Medical certificate of death", d: "Issued by the attending doctor or hospital. It states time and cause of death. You need it to register the death — it is not itself the official certificate." },
      { t: "Official death certificate", d: "Issued by the civil registry office of the municipality where the death occurred, usually within days and based on the medical certificate. This is the document every institution means when they say 'the death certificate'." }
    ]},
    { h2: "How many originals" },
    { p: "Ask for <em>at least five.</em> Typical takers: the bank (each bank, if there are several), the employer or pension office, the insurance company, the notary handling inheritance, and utilities or the housing association. Certified copies can often be made later — but standing in that queue twice is the errand everyone regrets." },
    { h2: "Who to notify, roughly in order" },
    { steps: [
      { t: "Pension and social security offices", d: "Promptly — payments made after the date of death are reclaimed later." },
      { t: "Banks", d: "Accounts are frozen on notification and released through the inheritance procedure. Before notifying, make sure shared household bills have another way of being paid." },
      { t: "Insurers", d: "Life and funeral policies often have claim windows. Bring the certificate and the policy number if you can find it." },
      { t: "Utilities, subscriptions, the digital accounts", d: "Not urgent, but each one stops a future painful reminder — the renewal e-mail, the birthday notification, the invoice in their name." }
    ]},
    { callout: { tint: "lavender", title: "If the death occurred abroad", line: "Foreign certificates must usually be legalised and officially translated before local offices accept them. Contact your consulate early — this path takes longer and is easier with guidance." } }
  ]
},

"Helping Children Understand and Process Loss": {
  dek: "Honest words, in small doses, with all the questions allowed. A guide for the conversation you never wanted to have.",
  minutes: 6,
  sections: [
    { p: "There is no perfect way to tell a child that someone they love has died. There is an honest way, and it is kinder than any softened version. Children can live with sad truth. What they cannot live with is confusion — gaps they will fill with their own imagination, which is always worse." },
    { h2: "The words matter" },
    { steps: [
      { t: "Use the real words: died, death", d: "'Went to sleep', 'went away', 'we lost her' — children take these literally. A child told grandma 'fell asleep' may fear beds. Died is a hard word that becomes bearable through use." },
      { t: "Explain what dead means, simply", d: "'Her body stopped working. She cannot feel cold or pain any more. She will not come back.' Short sentences. Then stop, and let the questions come." },
      { t: "Answer only what is asked", d: "Children take grief in small doses — a question, then back to playing. The playing is not indifference; it is how a child's mind rests. The questions will return for years, growing up alongside them." },
      { t: "Say the three reassurances out loud", d: "It is not your fault. You are safe and cared for. It is okay to be sad, and okay to play. Children quietly worry about all three — even when they never ask." }
    ]},
    { h2: "Let them take part" },
    { p: "Children generally do better attending the funeral than being excluded from it — if they are told beforehand what they will see, and have a trusted adult whose only job that day is them. Give them a role if they want one: a drawing in the casket, choosing a song, lighting a candle. Taking part is how children understand." },
    { callout: { tint: "blush", title: "Your grief is allowed to show", line: "Crying in front of children does not damage them — it teaches them feelings can be survived. 'I am sad because I miss grandpa' is a complete and healthy lesson." } },
    { h2: "When to seek help for a child" },
    { p: "Sleep problems, regression or anger are normal for weeks. Seek a child specialist if months pass without easing, if the child stops playing altogether, or if they speak of wanting to be with the person who died. Trust your knowledge of your own child." }
  ]
},

"What to Expect in the First Days After Loss": {
  dek: "The fog, the paperwork, the people — a map of days nobody prepares you for.",
  minutes: 4,
  sections: [
    { p: "The first days after a death have a strange double nature: time stops, and yet everything demands to happen at once. Knowing what is coming — in your body, at the door, on the phone — will not make it easy. It makes it navigable." },
    { h2: "What the days will hold" },
    { steps: [
      { t: "The unreality", d: "You may function strangely well, organise everything, comfort others — and feel nothing, or feel far away. This is shock doing its quiet work. The feelings will come later, when there is room for them." },
      { t: "The phone", d: "It will not stop. You are allowed to hand it to someone. One message to a group, sent by a friend, spares you the twentieth retelling." },
      { t: "The visitors and the food", d: "People arrive with casseroles because they don't have words. Let them. Accepting help is not a debt — it is giving people who love you something to do with their helplessness." },
      { t: "The paperwork", d: "A handful of things are truly urgent: the medical certificate, registering the death, the funeral arrangements. Everything else — banks, inheritance, belongings — waits. Truly." },
      { t: "The funeral decisions", d: "You will make more decisions in three days than in a normal three months. Take a second person to every appointment. Ask prices. Simple is not disrespectful." }
    ]},
    { callout: { tint: "sage", title: "The third week", line: "Around then, the visitors stop and the quiet begins — often the hardest stretch. Plan for it now: ask two people to check on you then, not this week." } },
    { p: "You will not do the first days perfectly. Nobody has, ever. Done gently is done well." }
  ]
},

"When loss comes without warning": {
  dek: "Sudden loss shakes the ground itself. First anchors for the first days.",
  minutes: 4,
  sections: [
    { p: "When death comes without warning, grief arrives tangled with shock, disbelief, and often the mind's desperate replaying: <em>if only, what if, why didn't I.</em> A sudden loss is not just sadness — it is the collapse of the assumption that the world is predictable. That is why it shakes everything, including things that seem unrelated." },
    { h2: "What sudden loss does" },
    { steps: [
      { t: "The replay loop", d: "Your mind returns to the last phone call, the last morning, searching for the moment it could have gone differently. This is not self-torture by choice — it is the mind trying to regain control. It softens with time. When the loop starts, name it: <em>this is the replay,</em> and let it pass through." },
      { t: "The guilt that isn't yours", d: "'I should have known.' 'I should have been there.' Hindsight invents warnings that did not exist. You made the best decisions available with what you knew then. That is all any person has ever had." },
      { t: "Fear for everyone else", d: "After sudden loss, many people check on their loved ones compulsively. Understandable — and worth saying out loud to those close to you, so they can reassure rather than be alarmed." }
    ]},
    { callout: { tint: "blush", title: "If images intrude", line: "If you witnessed the death or the scene replays in flashes that feel uncontrollable, that is a trauma response — treatable and worth treating early. A trauma-aware professional is the right door." } },
    { p: "Sudden grief runs on a longer clock. Give yourself the time you would give someone you love." }
  ]
},

"Grieving a loss that others may not see": {
  dek: "An ex-partner, a friend, a colleague, a pet. Your grief is real, even when others don't recognise it.",
  minutes: 4,
  sections: [
    { p: "Some griefs come with a script: flowers, leave from work, people asking how you are. Others come with silence. The death of an ex-partner, a friend, a colleague, an estranged parent, a pet — the world often has no place for these, and so the griever gets no place either. Psychologists call it <em>disenfranchised grief:</em> grief without permission." },
    { p: "But grief does not follow legal categories or family trees. It follows love and attachment. If the bond was real, the grief is real — full stop." },
    { h2: "Grieving without a script" },
    { steps: [
      { t: "Name the loss to yourself, precisely", d: "'My friend died and my daily life lost a voice in it.' Naming what was actually lost — the calls, the shared jokes, the future plans — gives your grief the shape others failed to see." },
      { t: "Find the ones who knew", d: "Even one person who understood what this bond meant is enough. If nobody around you did, a grief group or counselor becomes that person." },
      { t: "Make your own ritual", d: "You may not be invited to the funeral, or there may be none. Light a candle. Visit a place that was yours. Write them a letter. Rituals are not decoration — they are how humans process endings, and you are allowed one." },
      { t: "Guard against the comparison trap", d: "'Others lost more.' Grief is not a competition with limited seats. Someone else's greater loss does not make yours smaller." }
    ]},
    { callout: { tint: "sage", title: "For a pet", line: "The love was daily, physical and utterly honest — so the grief is too. Anyone who says 'it was just an animal' is telling you about themselves, not about your loss." } }
  ]
},

"One Thing at a Time: Managing Grief Overwhelm": {
  dek: "When the list is endless and your capacity is not — a method for the days you cannot think.",
  minutes: 3,
  sections: [
    { p: "Grief shrinks your capacity at exactly the moment life expands your obligations. The result is a particular kind of paralysis: so much to do that nothing gets done, and the undone things pile into guilt. The way out is not trying harder. It is making the next step smaller." },
    { h2: "The method" },
    { steps: [
      { t: "Everything out of your head", d: "Ten minutes, paper or phone: every task, worry and 'should' — written down, unsorted. A list can hold what a grieving mind cannot. The relief is immediate and real." },
      { t: "Circle three. Only three.", d: "Ask of each item: what happens if this waits a week? Most things answer: nothing. Circle the three where the answer is real. That is today's entire list." },
      { t: "Shrink the first step", d: "Not 'sort the bank' — 'find the folder with the bank papers'. A step you can do in ten minutes is a step that gets done. Momentum is built from small, not large." },
      { t: "Give one away", d: "Look at the list and mark what does not need <em>you</em> — it just needs someone. That is what 'how can I help?' has been waiting for." }
    ]},
    { callout: { tint: "sage", title: "Done gently is done well", line: "You will not do this season of life perfectly. Perfectly was never on the list." } },
    { cta: [ { label: "Turn your list into a Care Plan", href: "post-loss.html" } ] }
  ]
}

};
