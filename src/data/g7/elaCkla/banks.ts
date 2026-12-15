import { QuestionBankItem } from '../../../types'

export const G7_CKLA_BANKS: Record<string, QuestionBankItem[]> = {
  novelCraft: [
    {
      id: 'g7-ckla-nc-1',
      type: 'mc',
      prompt: 'In Hello, Universe, how do shifting points of view deepen the story?',
      choices: ['Multiple narrators reveal hidden motives and kindness', 'Only one speaker stays trapped alone', 'Events occur backwards every page', 'No conflict exists among friends'],
      answer: 'Multiple narrators reveal hidden motives and kindness',
      explanation: 'Alternating perspectives let readers watch characters misunderstand and then support each other.',
    },
    {
      id: 'g7-ckla-nc-2',
      type: 'mc',
      prompt: 'How does the Yukon setting in The Call of the Wild drive Buck’s transformation?',
      choices: ['Harsh cold awakens primal survival instincts', 'City sidewalks teach Buck polite manners', 'Mild beaches keep Buck asleep', 'Circus crowds applause makes him rich'],
      answer: 'Harsh cold awakens primal survival instincts',
      explanation: 'Jack London uses fierce Arctic setting to test adaptation, loyalty, and survival.',
    },
    {
      id: 'g7-ckla-nc-3',
      type: 'mc',
      prompt: 'Which element makes a literary analysis thesis stronger than simple plot summary?',
      choices: ['Interpreting how a device reveals deeper theme', 'Retelling chapter names in sequence', 'Listing every minor prop onstage', 'Quoting pages without explanation'],
      answer: 'Interpreting how a device reveals deeper theme',
      explanation: 'Strong literary claims argue what character choices or settings signify rather than repeating events.',
    },
  ],
  dramaGothic: [
    {
      id: 'g7-ckla-dg-1',
      type: 'mc',
      prompt: 'In Shakespeare’s The Tempest, why does Prospero forgive rather than destroy old enemies?',
      choices: ['Compassion wins out over proud vengeance', 'A storm sinks his own island forever', 'Caliban commands the royal navy', 'Miranda returns alone to Naples'],
      answer: 'Compassion wins out over proud vengeance',
      explanation: 'Shakespeare contrasts vengeance and mercy as Prospero lays down magic to return home.',
    },
    {
      id: 'g7-ckla-dg-2',
      type: 'mc',
      prompt: 'What central human conflict drives Strange Case of Dr. Jekyll and Mr. Hyde?',
      choices: ['Split between respectable facade and unchecked impulses', 'Search for buried Roman gold coins', 'Shipwreck off tropical coral reefs', 'Election battle in medieval London'],
      answer: 'Split between respectable facade and unchecked impulses',
      explanation: 'Stevenson uses Victorian London’s foggy streets to mirror the duality inside human nature.',
    },
    {
      id: 'g7-ckla-dg-3',
      type: 'mc',
      prompt: 'How does syntax variation improve formal persuasive and narrative paragraphs?',
      choices: ['Mixing sentence lengths controls rhythm and focus', 'Using only fragments speeds up essays', 'Repeating identical words adds poetry', 'Omitting commas improves grammar'],
      answer: 'Mixing sentence lengths controls rhythm and focus',
      explanation: 'Alternating complex explanatory sentences with crisp short claims emphasizes pivotal ideas.',
    },
  ],
  speculativeNonfiction: [
    {
      id: 'g7-ckla-sn-1',
      type: 'mc',
      prompt: 'What social warning does H.G. Wells weave into The Time Machine?',
      choices: ['Extreme class inequality fractures future society', 'Time clocks run fastest under oceans', 'Steam trains replace every library book', 'Solar eclipses last ten centuries'],
      answer: 'Extreme class inequality fractures future society',
      explanation: 'Wells uses science fiction about the Eloi and Morlocks to critique Victorian class divides.',
    },
    {
      id: 'g7-ckla-sn-2',
      type: 'mc',
      prompt: 'Why do Anne Frank’s diaries and tales remain powerful primary literature?',
      choices: ['Honest young voice captures hope inside crisis', 'Anonymous summaries list ration dates only', 'Fictional heroes conquer fantasy kingdoms', 'Newspaper editors wrote every chapter'],
      answer: 'Honest young voice captures hope inside crisis',
      explanation: 'Anne Frank blends sharp observation, family humor, and moral courage under Nazi occupation.',
    },
    {
      id: 'g7-ckla-sn-3',
      type: 'mc',
      prompt: 'Which research habit protects integrity when writing a formal Grade 7 paper?',
      choices: ['Using in-text citations linked to credible sources', 'Copying encyclopedia entries word-for-word', 'Choosing sources only by title length', 'Ignoring publication dates completely'],
      answer: 'Using in-text citations linked to credible sources',
      explanation: 'Verifying author expertise, evidence, and accurate citations avoids plagiarism.',
    },
  ],
}
