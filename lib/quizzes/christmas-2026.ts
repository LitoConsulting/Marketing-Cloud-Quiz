import { Quiz } from '../types';

// Cross-community Christmas meetup, 9 December 2026.
// Broad Salesforce trivia with a little Marketing and Nonprofit flavour.
// Facts checked 2026-12-07 against Salesforce Help, the Salesforce newsroom and press.
export const christmas2026: Quiz = {
  id: 'christmas-2026',
  title: 'Christmas Meetup Quiz',
  subtitle: 'Cross-Community Meetup',
  theme: 'christmas',
  questionDurationMs: 20_000,
  leaderboardAfterQuestion: 4,
  questions: [
    {
      type: 'mcq',
      text: 'Salesforce was born in a small San Francisco apartment. In which year?',
      options: ['1997', '2001', '1999', '2004'],
      correctAnswer: '1999',
      funFact: 'On 8 March 1999, Marc Benioff, Parker Harris, Frank Dominguez and Dave Moellenhoff got to work in a rented one-bedroom apartment on Telegraph Hill.',
    },
    {
      type: 'mcq',
      text: 'Codey is a bear. What kind of animal is Cloudy, the Trailhead character?',
      options: ['A yeti', 'A goat', 'A reindeer', 'A polar bear'],
      correctAnswer: 'A goat',
      funFact: 'Cloudy the Goat represents Salesforce Admins. The community created her after goat selfies went viral at Dreamforce. Codey the Bear represents developers.',
    },
    {
      type: 'mcq',
      text: "Salesforce's 1-1-1 model, now the Pledge 1% movement, gives away 1% of three things. Which three?",
      options: [
        'Revenue, profit and office space',
        'Equity, revenue and profit',
        'Product, advertising and profit',
        'Equity, product and employee time',
      ],
      correctAnswer: 'Equity, product and employee time',
      funFact: 'Pledge 1% was launched in December 2014 by Salesforce, Atlassian and the Entrepreneurs Foundation of Colorado. Through Power of Us, eligible nonprofits get 10 free Agentforce Nonprofit licenses.',
    },
    {
      type: 'truefalse',
      text: 'Support for Workflow Rules and Process Builder ended on 31 December 2025, so they all stopped running on 1 January 2026.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      funFact: 'They keep running, but without support or bug fixes. Salesforce recommends moving them to Flow before something breaks over the holidays.',
    },
    {
      type: 'mcq',
      text: 'Santa keeps finding the same child twice on his Nice List. A Matching Rule spots the duplicates. What decides whether the elves are blocked or just warned?',
      options: ['Duplicate Rule', 'Validation Rule', 'Assignment Rule', 'Sharing Rule'],
      correctAnswer: 'Duplicate Rule',
      funFact: 'Matching rules define what counts as a duplicate. Duplicate rules decide what happens when someone saves one: allow with an alert, or block.',
    },
    {
      type: 'truefalse',
      text: 'Salesforce Tower is the tallest building in San Francisco.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      funFact: '326 metres and 61 floors. On top sits Jim Campbell\'s "Day for Night": about 11,000 LEDs that show scenes from San Francisco every night.',
    },
    {
      type: 'mcq',
      text: "Santa's Apex trigger runs a SOQL query for every present in a loop. How many queries can one synchronous transaction run before it fails?",
      options: ['20', '50', '200', '100'],
      correctAnswer: '100',
      funFact: 'Asynchronous Apex gets 200. Either way, Santa should query once outside the loop and bulkify his trigger.',
    },
    {
      type: 'truefalse',
      text: 'Nonprofit Cloud (now called Agentforce Nonprofit) is installed as a managed package, just like the classic NPSP.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      funFact: 'NPSP is a set of managed packages. Nonprofit Cloud is built into the platform, so going from NPSP to it is a migration, not a package upgrade. NPSP is still supported but has had no new features since 2023.',
    },
    {
      type: 'mcq',
      text: "What is Salesforce's biggest acquisition so far?",
      options: ['Tableau', 'Slack', 'MuleSoft', 'Informatica'],
      correctAnswer: 'Slack',
      funFact: 'Slack cost 27.7 billion USD in 2021. Tableau went for 15.7 billion and Informatica for about 8 billion.',
    },
    {
      type: 'mcq',
      text: 'Which AI agent platform was the star of Dreamforce 2024?',
      options: ['Einstein GPT', 'Einstein Copilot', 'Slack AI', 'Agentforce'],
      correctAnswer: 'Agentforce',
      funFact: 'Agentforce was unveiled in September 2024, and Einstein Copilot was folded into it. Rumour has it Santa now lets agents sort the wish lists.',
    },
  ],
};
