import { QuestionBankItem } from '../../../types'

export const G8_CKLA_BANKS: Record<string, QuestionBankItem[]> = {
  fictionGothic: [
    {
      id: 'g8-ckla-fg-1',
      type: 'mc',
      prompt: 'How do short stories in Us, in Progress explore identity and belonging?',
      choices: ['Characters navigate family heritage and hard choices', 'Robots fight Martian kings on asteroids', 'Rules forbid dialogue between generations', 'Events describe Roman architecture only'],
      answer: 'Characters navigate family heritage and hard choices',
      explanation: 'Stories by Guadalupe Garcia McCall and peers show teens balancing community ties and personal voice.',
    },
    {
      id: 'g8-ckla-fg-2',
      type: 'mc',
      prompt: 'What central ethical warning emerges in Mary Shelley’s Frankenstein?',
      choices: ['Creators bear responsibility for unchecked ambition', 'Science should ban all medical textbooks', 'Arctic explorers always find warm forests', 'Victorian storms happen inside laboratories'],
      answer: 'Creators bear responsibility for unchecked ambition',
      explanation: 'Victor’s abandonment of his creation forces readers to weigh empathy alongside scientific power.',
    },
    {
      id: 'g8-ckla-fg-3',
      type: 'mc',
      prompt: 'Why does Shelley wrap Frankenstein inside nested letters and frame stories?',
      choices: ['Multiple narrators invite readers to judge truth', 'Publishing companies lost half the pages', 'Alphabet order demanded ocean letters', 'Each chapter describes a different planet'],
      answer: 'Multiple narrators invite readers to judge truth',
      explanation: 'Walton’s letters, Victor’s confession, and the Creature’s tale create layered moral ambiguity.',
    },
  ],
  rhetoricVoice: [
    {
      id: 'g8-ckla-rv-1',
      type: 'mc',
      prompt: 'Why did learning to read mean freedom to Frederick Douglass?',
      choices: ['Literacy exposed slavery’s injustice and fueled escape', 'Books paid monthly silver factory wages', 'Newspapers replaced Atlantic sailing ships', 'Spelling contests elected city mayors'],
      answer: 'Literacy exposed slavery’s injustice and fueled escape',
      explanation: 'In his Narrative, Douglass shows how reading unlocked critical thinking and passionate abolitionist speech.',
    },
    {
      id: 'g8-ckla-rv-2',
      type: 'mc',
      prompt: 'How did Harlem Renaissance writers like Langston Hughes reshape American literature?',
      choices: ['Celebrated Black artistry, jazz rhythms, and dignity', 'Copied medieval Latin prose styles strictly', 'Banned music from public theater halls', 'Wrote only silent botanical encyclopedias'],
      answer: 'Celebrated Black artistry, jazz rhythms, and dignity',
      explanation: 'Poets, essayists, and artists forged vibrant modernist forms rooted in African American experience.',
    },
    {
      id: 'g8-ckla-rv-3',
      type: 'mc',
      prompt: 'Which persuasive appeal relies on credible character and shared moral values?',
      choices: ['Ethos', 'Dramatic aside', 'Passive participle', 'Foreshadowing'],
      answer: 'Ethos',
      explanation: 'Speakers pair ethos (credibility), pathos (emotion), and logos (logical evidence) in A More Perfect Union.',
    },
  ],
  shakespeareCapstone: [
    {
      id: 'g8-ckla-sc-1',
      type: 'mc',
      prompt: 'How does Shakespeare build comedy inside Twelfth Night?',
      choices: ['Disguises, mistaken twins, and clever wordplay', 'Dark castle ghosts and tragic duels', 'Ten-year naval voyages around Greece', 'Silent pantomime without spoken wit'],
      answer: 'Disguises, mistaken twins, and clever wordplay',
      explanation: 'Viola’s disguise in Illyria sparks comic misunderstandings before joyful reconciliations.',
    },
    {
      id: 'g8-ckla-sc-2',
      type: 'mc',
      prompt: 'In active vs. passive voice, why do essays favor active verbs?',
      choices: ['Direct subjects make arguments crisp and energetic', 'Active verbs remove punctuation from quotes', 'Passive voice always breaks spelling rules', 'Only adverbs belong inside conclusions'],
      answer: 'Direct subjects make arguments crisp and energetic',
      explanation: 'Active voice names who acts clearly ("Douglass challenged injustice"), tightening formal style.',
    },
    {
      id: 'g8-ckla-sc-3',
      type: 'mc',
      prompt: 'Which defense skill strengthens a high-school-readiness research presentation?',
      choices: ['Answering counterquestions with cited scholarly proof', 'Reading slides silently word-for-word', 'Dismissing differing viewpoints quickly', 'Replacing charts with personal guesses'],
      answer: 'Answering counterquestions with cited scholarly proof',
      explanation: 'Anticipating skeptical questions and answering calmly with verified evidence shows true mastery.',
    },
  ],
}
