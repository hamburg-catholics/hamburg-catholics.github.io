// Works out the season of the Church year from the date, so the site can take
// its liturgical colour. Loaded in <head> to set the colour before first paint.
var churchYear = (function () {
  // Dates are handled in UTC so that clock changes can't shift a day.
  function day(year, month, date) { return new Date(Date.UTC(year, month - 1, date)); }
  function add(date, days) { return new Date(date.getTime() + days * 86400000); }

  // Easter Sunday in the Gregorian calendar (Meeus/Jones/Butcher).
  function easter(year) {
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return day(year, Math.floor(n / 31), (n % 31) + 1);
  }

  // The first Sunday of Advent is the Sunday from 27 November to 3 December.
  function advent(year) {
    var last = day(year, 12, 3);
    return add(last, -last.getUTCDay());
  }

  // The seasons of the Church year that begins in Advent of the given year.
  function seasons(year) {
    var easterDay = easter(year + 1), epiphany = day(year + 1, 1, 6);
    var baptism = add(epiphany, 7 - epiphany.getUTCDay()); // Sunday after Epiphany
    return [
      { id: 'advent', name: 'Advent', start: advent(year) },
      { id: 'christmas', name: 'Christmas', start: day(year, 12, 25) },
      { id: 'ordinary', name: 'Ordinary Time', start: add(baptism, 1) },
      { id: 'lent', name: 'Lent', start: add(easterDay, -46) },
      { id: 'easter', name: 'Easter', start: easterDay },
      { id: 'pentecost', name: 'Pentecost', start: add(easterDay, 49) },
      { id: 'ordinary', name: 'Ordinary Time', start: add(easterDay, 50) }
    ];
  }

  var now = new Date();
  var today = day(now.getFullYear(), now.getMonth() + 1, now.getDate());
  var year = today.getUTCFullYear();
  if (today < advent(year)) { year -= 1; }
  var list = seasons(year), end = advent(year + 1), current = 0;
  list.forEach(function (season, i) {
    season.end = i + 1 < list.length ? list[i + 1].start : end;
    if (today >= season.start) { current = i; }
  });
  document.documentElement.setAttribute('data-season', list[current].id);
  return { today: today, seasons: list, current: current, start: list[0].start, end: end };
})();
