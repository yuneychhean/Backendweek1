import { RaceScoresService } from './service/RaceScoresService.js';

const raceManager = new RaceScoresService();

raceManager.loadFromFile('./data/raceScores.json');

const time1 = raceManager.getTimeForParticipant('participant1', 'swim');
console.log('participant1 swim time:', time1?.toString());

const time2 = raceManager.getTimeForParticipant('participant2', 'swim');
console.log('participant2 swim time:', time2?.toString());

const totalTime1 = raceManager.getTotalTimeForParticipant('participant1');
console.log('participant1 total time:', totalTime1.toString());

const totalTime2 = raceManager.getTotalTimeForParticipant('participant2');
console.log('participant2 total time:', totalTime2.toString());