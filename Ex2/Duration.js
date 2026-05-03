class Duration {
  /**
   * Total duration in seconds.
   * @type {number}
   * @private
   */
  _totalSeconds;

  /**
   * Creates a new Duration object.
   * @param {number} [seconds=0] - The number of seconds.
   */
  constructor(seconds) {
    // YOUR CODE
    this._totalSeconds = Number.isFinite(seconds) ? seconds : 0;
  }

  /**
   * Creates a new Duration from a number of minutes and seconds.
   * @param {number} [minutes=0] - The number of minutes.
   * @param {number} [seconds=0] - The number of seconds.
   * @returns {Duration} A new Duration instance.
   */
  static fromMinutesAndSeconds(minutes = 0, seconds = 0) {
    // YOUR CODE
    const totalSeconds = minutes * 60 + seconds;
    return new Duration(totalSeconds);
  }
  /**
   * Converts the duration into a human-readable string, e.g., "2m 30s".
   * @returns {string} the formatted duration string.
   */
  toString = () => {
    const minutes = Math.floor(this._totalSeconds / 60);
    const seconds = this._totalSeconds % 60;

    return `${minutes}m ${seconds}s`;
  };

  /**
   * Returns a new Duration by adding another duration.
   * @param {Duration} other - Another duration to add.
   * @returns {Duration} A new Duration representing the sum.
   */
  plus = (other) => {
    // YOUR CODE
    return new Duration(this._totalSeconds + other._totalSeconds);
  };
  /**
   *  YOUR COMMENT
   */
  minus = (other) => {
    // YOUR CODE
    return new Duration(this._totalSeconds - other._totalSeconds);
  };
} 


const d1 = new Duration(120); // 120 seconds
const d2 = Duration.fromMinutesAndSeconds(2, 30); // 150 seconds

console.log(d2.minus(d1).toString); // 120
console.log('\n=== Q4: toString ===');
console.log(d1.toString()); // "2m 0s"
console.log(d2.toString()); // "2m 30s"

