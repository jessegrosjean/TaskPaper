/*
 * decaffeinate suggestions:
 * DS207: Consider shorter variations of null checks
 * Full docs: https://github.com/decaffeinate/decaffeinate/blob/main/docs/suggestions.md
 */
// See: https://github.com/atom/marker-index
//
// Todo: Implements overlapping markers in similar way that run-buffer is
// implemented. Use create tree spans for each change point. Allow the markers
// to be associated with multiple spans if needed. In this way it's possible to
// have overlapping ranges.
// Currently unused prototype; kept for the overlapping-markers idea above.
export class Marker {
  string: string;

  constructor(string?: string | null) {
    if (string == null) { string = ''; }
    this.string = string;
  }
}