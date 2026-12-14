export type InsightArticle = {
  slug: string;
  title: string;
  description: string;
  introduction: string;
  sections: {
    heading: string;
    paragraphs: string[];
    points?: string[];
  }[];
};

export const insightArticles: InsightArticle[] = [
  {
    slug: "what-is-active-listening",
    title: "What Is Active Listening and Why Is It Important?",
    description:
      "Learn what active listening looks like in everyday conversations, with practical ways to give someone your attention without rushing to fix things.",
    introduction:
      "Active listening is the practice of giving another person your attention and trying to understand what they mean before deciding how to respond. It is less about having the perfect words and more about being present, curious, and respectful.",
    sections: [
      {
        heading: "Listening is more than waiting to speak",
        paragraphs: [
          "In an ordinary conversation, it is easy to start preparing a reply while the other person is still talking. Active listening asks us to pause that impulse. Notice the speaker's words, tone, and pace, and leave room for them to finish a thought.",
          "That does not mean guessing what someone feels or agreeing with everything they say. It means checking your understanding rather than treating your first interpretation as fact.",
        ],
      },
      {
        heading: "Small habits that help",
        paragraphs: [
          "You can show attention with simple, natural responses. A short reflection such as “It sounds like that was a difficult day” gives the speaker a chance to confirm, correct, or add context. An open question can invite more detail, as long as the person is comfortable continuing.",
        ],
        points: [
          "Let the other person finish before responding.",
          "Ask whether they want listening, questions, or ideas.",
          "Reflect the meaning you heard and make space for correction.",
          "Respect pauses and the choice not to share more.",
        ],
      },
      {
        heading: "A useful practice in everyday life",
        paragraphs: [
          "Active listening can make conversations with friends, family, and colleagues more considerate. It is a communication skill, not a way to diagnose or treat a problem, and it does not guarantee that a person will feel better. When someone needs clinical or urgent help, listening can sit alongside—not replace—support from qualified services.",
          "Onkar's [friendly listening service](/services) is a non-clinical space for everyday conversation. Read more about the [approach and boundaries](/approach) before deciding whether it suits you.",
        ],
      },
    ],
  },
  {
    slug: "why-talking-can-help",
    title: "Why Meaningful Conversations Matter",
    description:
      "Explore how attention, curiosity, and shared respect can make everyday conversations more meaningful without promising a particular outcome.",
    introduction:
      "A meaningful conversation does not need a dramatic subject or a perfect response. Often it comes from giving each other attention, asking with genuine curiosity, and making room for the other person to finish a thought.",
    sections: [
      {
        heading: "Attention can change the rhythm",
        paragraphs: [
          "Phones, interruptions, and the urge to prepare a reply can make a conversation feel hurried. Setting a distraction aside, allowing a pause, or reflecting a point back can show that you are trying to understand. These small habits do not guarantee a particular feeling or result, but they can make the exchange more attentive.",
          "Meaningful does not always mean serious. Sharing a curiosity, a recent experience, or a small detail can create a genuine exchange when both people have room to participate.",
        ],
      },
      {
        heading: "Curiosity and respect matter",
        paragraphs: [
          "Open questions can invite someone to add context, but they should not feel like an interview. Ask whether the person wants to continue, accept a correction if you misunderstood, and avoid assuming that you know what an experience means to them. A conversation can include different perspectives without turning into a debate.",
        ],
        points: [
          "Give each person room to speak and respond.",
          "Ask before offering advice or changing to problem-solving.",
          "Respect pauses, topic changes, and what someone chooses not to share.",
          "Let the conversation end naturally rather than forcing a conclusion.",
        ],
      },
      {
        heading: "Choose the right kind of conversation",
        paragraphs: [
          "A conversation with a friend, family member, peer, or qualified professional can serve different needs. If you want a non-clinical one-to-one conversation about everyday experiences, review Onkar's [friendly listening services](/services) and [service boundaries](/safety). A friendly conversation is not therapy, counselling, medical treatment, or crisis support.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-in-a-friendly-listening-session",
    title: "What Happens During a Friendly Listening Session?",
    description:
      "Understand the basic steps of a one-to-one friendly conversation, from a request and availability check to a respectful, non-clinical session.",
    introduction:
      "If you have not booked a listening session before, knowing what to expect can make the decision simpler. The format here is a friendly, non-clinical conversation. It is not a therapy appointment, and a request does not confirm a time.",
    sections: [
      {
        heading: "Before the conversation",
        paragraphs: [
          "You can use the [booking form](/booking) to send your preferred date, time, conversation type, and voice or text preference. Onkar checks availability and follows up to confirm or discuss another option. The form is a request only; wait for confirmation before treating a time as booked.",
          "You do not need to prepare a polished explanation. It is enough to have a general idea of what you would like to talk about—or to say that you are not sure yet.",
        ],
      },
      {
        heading: "During the session",
        paragraphs: [
          "You choose what to discuss and how much to share. A listener may ask a gentle question or reflect a point back to check understanding. You can ask for fewer questions, request a pause, change the subject, or end the conversation.",
          "The service is intended for everyday conversation and attentive listening. It does not provide diagnosis, treatment, clinical counselling, crisis intervention, or guaranteed outcomes.",
        ],
      },
      {
        heading: "Afterward and practical boundaries",
        paragraphs: [
          "There is no required outcome or homework. You may simply return to your day, or decide on a next step that feels right to you. Before booking, review the [service boundaries and safety information](/safety) and the [privacy policy](/privacy).",
          "If you need immediate help or mental-health care, contact a qualified professional or the relevant local support service rather than relying on a friendly listening session.",
        ],
      },
    ],
  },
  {
    slug: "how-to-find-someone-to-talk-to-online",
    title: "How to Find Someone to Talk to Online",
    description:
      "Practical questions to ask when choosing an online conversation or listening service, including privacy, boundaries, format, and when to seek professional care.",
    introduction:
      "There are different reasons to look for someone to talk to online. You might want a friendly conversation, peer connection, practical advice, or professional care. Being clear about the kind of support you need is a useful first step.",
    sections: [
      {
        heading: "Check what the service actually offers",
        paragraphs: [
          "Read the service description and look for plain explanations of the format, who provides it, how availability is confirmed, and what it does not provide. Do not assume that a warm tone or a listening label means the service is clinical or professionally regulated.",
          "If you need diagnosis, treatment, or counselling, check the provider's relevant qualifications and consider a qualified health professional. A non-clinical friendly conversation is a different kind of service.",
        ],
      },
      {
        heading: "Review privacy and practical details",
        paragraphs: [
          "Before submitting personal information, read the privacy policy and understand what details are requested, why they are needed, and how to ask questions. Share only information relevant to the conversation and avoid sending highly sensitive details through a general form.",
          "Confirm the communication format, time, price if applicable, and cancellation expectations directly with the provider. A booking request is not the same as a confirmed appointment.",
        ],
        points: [
          "Look for clear service boundaries and contact details.",
          "Check how a request becomes a confirmed time.",
          "Choose a format that works for your access and comfort.",
          "Use professional or emergency support for clinical or urgent needs.",
        ],
      },
      {
        heading: "Decide whether the fit feels right",
        paragraphs: [
          "You can ask questions before agreeing to a conversation. A good fit should include clear expectations and respect for your choice about what to share. Explore Onkar's [friendly listening services](/services), [safety information](/safety), and [contact options](/contact) before making a request.",
        ],
      },
    ],
  },
  {
    slug: "importance-of-non-judgmental-conversations",
    title: "The Importance of Non-Judgmental Listening",
    description:
      "Explore what a respectful, non-judgmental conversation can mean—and how curiosity, consent, and clear boundaries support better listening.",
    introduction:
      "A non-judgmental conversation is not one where every idea is approved or every response is easy. It is one where people try to understand before criticising, avoid assumptions, and make room for a different perspective.",
    sections: [
      {
        heading: "Curiosity instead of assumption",
        paragraphs: [
          "People can describe the same event in different ways. Asking what a moment meant to the speaker is often more respectful than deciding what they must have felt. If you are unsure, reflect what you heard and invite correction.",
          "Non-judgment also does not require the listener to agree, solve a problem, or hide their own boundaries. Honest limits can be communicated kindly.",
        ],
      },
      {
        heading: "Consent keeps the conversation collaborative",
        paragraphs: [
          "A question can feel supportive to one person and intrusive to another. Ask whether they would like to talk about a subject, and accept a change of topic or a decision to stop. Listening means paying attention to the person's choices, not only their words.",
        ],
        points: [
          "Use open questions only when the person wants to continue.",
          "Avoid labels and conclusions about someone else's experience.",
          "Ask before offering advice or sharing a personal comparison.",
          "Respect privacy while being honest about the limits of confidentiality.",
        ],
      },
      {
        heading: "Everyday listening has limits",
        paragraphs: [
          "Respectful conversation can support connection, but it is not professional mental-health care. Onkar's [approach](/approach) is centered on patient, non-clinical listening, with service boundaries explained on the [safety page](/safety).",
        ],
      },
    ],
  },
  {
    slug: "active-listening-vs-everyday-conversation",
    title: "Active Listening vs. Everyday Conversation",
    description:
      "Compare active listening with casual conversation and learn when a slower, more attentive style can be useful.",
    introduction:
      "Everyday conversation often moves quickly between stories, questions, and shared opinions. Active listening is a more deliberate way of paying attention, especially when one person wants time to explain a thought.",
    sections: [
      {
        heading: "Different rhythms, not a ranking",
        paragraphs: [
          "Casual conversation is valuable for humour, connection, exchanging news, and learning about one another. It can move naturally between speakers. Active listening places more attention on one person's experience for a while, without treating that style as better for every situation.",
          "A listener might summarise what they heard, ask a clarifying question, or leave a pause. These are invitations, not rules. The person speaking can ask for a different response or bring the conversation back to a lighter topic.",
        ],
      },
      {
        heading: "What active listening does not mean",
        paragraphs: [
          "It does not mean analysing someone, agreeing with every statement, or taking responsibility for their decisions. It is not a substitute for counselling, therapy, or other professional support. Clear expectations help prevent a friendly conversation from being mistaken for a clinical service.",
        ],
      },
      {
        heading: "Choosing the style that fits",
        paragraphs: [
          "You can tell a friend what you need: “Could you listen for a few minutes before we look at solutions?” In a one-to-one session, you can ask questions about the format and boundaries first. See the [service overview](/services) or [request a conversation](/booking) if a non-clinical listening session sounds suitable.",
        ],
      },
    ],
  },
  {
    slug: "how-to-become-a-better-listener",
    title: "How to Become a Better Listener",
    description:
      "Simple, everyday listening practices: give attention, check your understanding, ask before advising, and respect another person's boundaries.",
    introduction:
      "Becoming a better listener is a practice, not a personality type. Small choices—putting distractions aside, allowing a person to finish, and checking what they mean—can make an everyday conversation more thoughtful.",
    sections: [
      {
        heading: "Give attention without performing",
        paragraphs: [
          "If it is practical, reduce distractions and face the person. You do not need to maintain perfect eye contact or have a clever response ready. Notice when your mind starts composing advice and gently return your attention to what is being said.",
          "Allow pauses. A silence may give someone time to think; it does not always need to be filled with a new question.",
        ],
      },
      {
        heading: "Check understanding and ask before advising",
        paragraphs: [
          "A short reflection can help you check whether you understood: “Have I got that right?” Be open to correction. Before offering a suggestion, ask whether the person wants ideas, help with a practical task, or simply a chance to be heard.",
        ],
        points: [
          "Let the speaker finish their thought.",
          "Use an open question when it helps, not as an interrogation.",
          "Reflect what you heard without telling the person what they feel.",
          "Respect a boundary, a topic change, or a request to stop.",
        ],
      },
      {
        heading: "Notice your own limits too",
        paragraphs: [
          "Listening does not mean being available at every moment or handling a situation alone. You can be kind and still explain when you are unable to continue or when professional help may be more appropriate.",
          "For more about Onkar's non-clinical listening style, visit [My Approach](/approach). If you are looking for a listener, review the [service boundaries](/safety) before requesting a session.",
        ],
      },
    ],
  },
  {
    slug: "why-people-sometimes-need-someone-to-listen",
    title: "Why People Sometimes Need Someone to Listen",
    description:
      "Understand why someone may want attention, company, or room to speak before advice, and how to ask what kind of response would help.",
    introduction:
      "People look for a listener for many different reasons: to share an everyday moment, put a thought into words, or have a conversation without immediately moving to solutions. Wanting to be heard is not a diagnosis, and it does not mean every situation can be handled by conversation alone.",
    sections: [
      {
        heading: "Sometimes listening is the response someone wants",
        paragraphs: [
          "When someone begins to share something, it can be tempting to offer a fix or compare it with your own experience. Those responses may be useful at another moment, but first ask what the person wants from the conversation. A simple question such as “Would you like me to listen, help think through options, or do something practical?” lets them guide the exchange.",
          "A listener can make room for a person to finish a thought, pause, or correct a misunderstanding. This does not promise that a difficulty will change; it is a way to show attention and respect in the conversation itself.",
        ],
      },
      {
        heading: "Different needs call for different support",
        paragraphs: [
          "A friend may offer company, a family member may help with a practical task, and a qualified professional may provide clinical guidance. Ask what kind of help is wanted rather than assuming that a single conversation fits every need.",
        ],
        points: [
          "For company, ask whether the person would like to talk or spend time together.",
          "For a practical problem, ask what task or next step would be useful.",
          "For clinical concerns, encourage contact with a qualified professional.",
          "For immediate danger, contact local emergency services.",
        ],
      },
      {
        heading: "Know when a friendly listener is not enough",
        paragraphs: [
          "Onkar's [friendly listening service](/services) is for non-clinical conversation about everyday experiences. It does not provide therapy, counselling, medical treatment, diagnosis, or emergency response. Review the [service boundaries](/safety) and the [conversation request process](/booking) before deciding whether it fits.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-a-meaningful-conversation",
    title: "How to Start a Meaningful Conversation",
    description:
      "Practical ways to begin a thoughtful conversation with context, consent, open questions, and respect for the other person's choice to continue.",
    introduction:
      "A meaningful conversation can begin with a small, specific opening rather than a perfect question. The most useful starting point is often attention to the other person's context and an invitation they can comfortably accept or decline.",
    sections: [
      {
        heading: "Start with context and consent",
        paragraphs: [
          "Choose a moment when neither person is being rushed, then say why you would like to talk. You might ask, “Would now be a good time to catch up?” or “Would you like to tell me more about that?” If the person is busy or does not want to continue, respect the answer and offer another time only if appropriate.",
          "A direct invitation is usually more considerate than pressing someone with a personal question in a public or uncomfortable setting. Share only what is needed to explain your interest.",
        ],
      },
      {
        heading: "Ask open questions and listen to the answer",
        paragraphs: [
          "Questions such as “What was that like for you?” can invite detail, but a question should not become an interrogation. Listen to the response, notice whether the person wants to say more, and leave room for silence. Reflecting a few words back can help check understanding: “It sounds like that mattered to you—is that right?”",
        ],
        points: [
          "Use one question at a time.",
          "Ask before offering advice or a personal comparison.",
          "Accept a short answer, a change of topic, or a pause.",
          "Let the other person correct your understanding.",
        ],
      },
      {
        heading: "Let the conversation end naturally",
        paragraphs: [
          "A thoughtful exchange does not need to end with a lesson or solution. You can acknowledge what the person shared, thank them for talking, and check whether they would like to continue another time. For more practical habits, read [how to become a better listener](/insights/how-to-become-a-better-listener) and learn about Onkar's [non-clinical conversation services](/services).",
        ],
      },
    ],
  },
  {
    slug: "non-clinical-listening-service",
    title: "What to Expect From a Non-Clinical Listening Service",
    description:
      "Learn what a non-clinical listening service may offer, how to check booking and privacy details, and when professional or urgent support is needed.",
    introduction:
      "A non-clinical listening service offers conversation, not healthcare. Before sending a request, check what the provider actually offers, how a time is confirmed, and what the service cannot do. Clear expectations help you choose the right kind of support.",
    sections: [
      {
        heading: "What the service is",
        paragraphs: [
          "Friendly listening is a one-to-one conversation in which a person can talk about everyday thoughts and experiences. A listener may pay attention, ask a clarifying question, or reflect what they heard. The person speaking chooses what to share; there is no requirement to arrive with a particular topic or outcome.",
          "Onkar offers [friendly conversation and active listening formats](/services). The booking form lets you suggest a voice or text format and preferred date and time. A request is not a confirmed session; wait for confirmation and check any practical details before agreeing.",
        ],
      },
      {
        heading: "What it does not provide",
        paragraphs: [
          "A non-clinical listener does not diagnose, treat, counsel, prescribe, or provide crisis intervention. Friendly conversation is not a substitute for a doctor, therapist, counsellor, or other qualified professional. If you need clinical advice, contact an appropriately qualified provider.",
        ],
      },
      {
        heading: "Check privacy, practical details, and fit",
        paragraphs: [
          "Before sharing personal information, read the provider's privacy policy and ask how form details are handled if anything is unclear. Confirm the format, timing, duration, any fee, and cancellation expectations directly; do not assume these from a booking form. Share only what you are comfortable sharing.",
          "Review Onkar's [service boundaries](/safety). If the service sounds appropriate for everyday conversation, you can [send a request](/booking); if you have a question first, use the [contact page](/contact). For urgent danger, use local emergency support instead.",
        ],
      },
    ],
  },
];
