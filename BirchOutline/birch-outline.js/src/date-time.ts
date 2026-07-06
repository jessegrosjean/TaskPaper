import * as DateTimeParser from './date-time-parser';
import moment from 'moment';

// Public: Date and time parsing and conversion.
export class DateTime {

  // Public: Parse the given string and return associated {Date}.
  //
  // - `string` The date/time {String}.
  //
  // Returns {Date} or null.
  static parse(string: string): Date | null {
    try {
      return DateTimeParser.parse(string, { moment }).toDate();
    } catch {
      const m = moment(string, moment.ISO_8601, true);
      if (m.isValid()) {
        return m.toDate();
      } else {
        return null;
      }
    }
  }

  // Public: Format the given date/time {String} or {Date} as a minimal absolute date/time {String}.
  //
  // - `dateOrString` The date/time {String} or {Date} to format.
  //
  // Returns {String}.
  static format(dateOrString: string | Date, showMillisecondsIfNeeded?: boolean | null, showSecondsIfNeeded?: boolean | null): string {
    let m: moment.Moment;
    if (showMillisecondsIfNeeded == null) { showMillisecondsIfNeeded = true; }
    if (showSecondsIfNeeded == null) { showSecondsIfNeeded = true; }
    try {
      // The grammar only handles strings; a Date input throws here and falls
      // through to the moment() constructor below (preserved behavior).
      m = DateTimeParser.parse(dateOrString as string, { moment });
    } catch {
      m = moment(dateOrString, moment.ISO_8601, true);
      if (!m.isValid()) {
        return 'invalid date';
      }
    }

    if (m.milliseconds() && showMillisecondsIfNeeded) {
      return m.format('YYYY-MM-DD HH:mm:ss:SSS');
    } else if (m.seconds() && showSecondsIfNeeded) {
      return m.format('YYYY-MM-DD HH:mm:ss');
    } else if (m.hours() || m.minutes()) {
      return m.format('YYYY-MM-DD HH:mm');
    } else {
      return m.format('YYYY-MM-DD');
    }
  }
}
