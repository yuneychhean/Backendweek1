export class Duration {
  _totalSeconds;

  constructor(seconds = 0) {
    this._totalSeconds = seconds;
  }

  static fromMinutesAndSeconds(minutes = 0, seconds = 0) {
    return new Duration(minutes * 60 + seconds);
  }

  static fromObject(obj) {
    return new Duration(obj._totalSeconds ?? 0);
  }

  get totalSeconds() {
    return this._totalSeconds;
  }

  toString = () => {
    const minutes = Math.floor(this._totalSeconds / 60);
    const seconds = this._totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
  };

  plus = (other) => new Duration(this._totalSeconds + other._totalSeconds);
  minus = (other) => new Duration(this._totalSeconds - other._totalSeconds);
}