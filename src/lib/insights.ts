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
    title: "What Is Active Listening and Why Does It Matter?",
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
    title: "Why Having Someone to Talk to Can Be Valuable",
    description:
      "A grounded look at how everyday conversation can create space to express a thought, feel heard, and consider what matters to you.",
    introduction:
      "Sometimes a thought becomes easier to understand when you say it out loud to someone who is willing to listen. A conversation cannot solve every situation, but it can offer a pause in which you can put your own words around what is happening.",
    sections: [
      {
        heading: "Making room for your own perspective",
        paragraphs: [
          "When someone listens without immediately changing the subject or offering a solution, you may have more room to explain what matters to you. You can decide what to share and what to keep private. The listener's role is not to take control of your choices.",
          "Being heard is not the same as receiving agreement, advice, or a promise that circumstances will change. A respectful conversation leaves room for different views and realistic expectations.",
        ],
      },
      {
        heading: "Choosing the right kind of support",
        paragraphs: [
          "A friend, family member, peer group, or qualified professional may be the right person to contact, depending on what you need. Consider whether you want company, practical help, professional guidance, or urgent support. You can say what would be useful before the conversation begins.",
        ],
        points: [
          "Choose someone you feel comfortable contacting.",
          "Share only the detail you want to share.",
          "Ask for a specific kind of response, such as listening or practical help.",
          "Seek professional or emergency support when the situation calls for it.",
        ],
      },
      {
        heading: "A conversation is not a substitute for care",
        paragraphs: [
          "A friendly conversation is non-clinical. It is not therapy, counselling, medical treatment, or crisis response. If you are looking for a calm one-to-one conversation about everyday experiences, you can learn what happens in [a friendly listening session](/insights/what-happens-in-a-friendly-listening-session). For urgent concerns, use the appropriate professional or emergency service.",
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
    title: "The Importance of Non-Judgmental Conversations",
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
];
