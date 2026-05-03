import fs from 'fs';
import { Duration } from '../model/Duration.js';
import { RaceResult } from '../model/RaceResult.js';

export class RaceScoresService {
  _raceResults = [];

  addRaceResult(result) {
    this._raceResults.push(result);
  }

  saveToFile(filePath) {
    const data = JSON.stringify(this._raceResults, null, 2);
    fs.writeFileSync(filePath, data, 'utf8');
    console.log(`Saved to ${filePath}`);
  }

  loadFromFile(filePath) {
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(data);
      this._raceResults = parsed.map((obj) => RaceResult.fromObject(obj));
      console.log(`Loaded from ${filePath}`);
      return true;
    } catch (error) {
      console.error('Error:', error.message);
      return false;
    }
  }

  getTimeForParticipant(participantId, sport) {
    const result = this._raceResults.find(
      (r) => r.participantId === participantId && r.sport === sport
    );
    return result ? result.duration : null;
  }

  getTotalTimeForParticipant(participantId) {
    const results = this._raceResults.filter(
      (r) => r.participantId === participantId
    );
    if (results.length === 0) return new Duration(0);
    return results.reduce((total, r) => total.plus(r.duration), new Duration(0));
  }
}