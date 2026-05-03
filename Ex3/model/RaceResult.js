import { Duration } from './Duration.js';

export class RaceResult {
  _participantId;
  _sport;
  _duration;

  constructor(participantId, sport, duration) {
    this._participantId = participantId;
    this._sport = sport;
    this._duration = duration;
  }

  get participantId() { return this._participantId; }
  get sport() { return this._sport; }
  get duration() { return this._duration; }

  static fromObject(obj) {
    return new RaceResult(
      obj._participantId,
      obj._sport,
      Duration.fromObject(obj._duration)
    );
  }
}