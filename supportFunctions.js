// Counts how many times searchstr appears in target
function FindCount(target, searchstr) {
  // Create a global regex for searchstr
  var regex = new RegExp(searchstr, 'g');
  var matches = target.match(regex);
  return matches ? matches.length : 0;
}

//Replace all find with replacement in target
function FindReplace(target, find, replacement) {
  // Create a regex with 'g' flag for all replacements
  var regex = new RegExp(find, 'g');
  return target.replace(regex, replacement);
}

//Replace double occurrences of a word with a single
function ReplaceDouble(target, word) {
  // Create regex to find double words like "word word"
  var regex = new RegExp('\\b(' + word + ') \\1\\b', 'gi');
  return target.replace(regex, '$1');
}

// Capitalize first letter of each sentence
function StartCap(target) {
  // Capitalize first letter of string
  target = target.charAt(0).toUpperCase() + target.slice(1);
  // Capitalize first letter after sentence-ending punctuation
  return target.replace(/([\.!\?]\s*)([a-z])/g, function(match, p1, p2) {
    return p1 + p2.toUpperCase();
  });
}

//New useful function: Remove extra spaces
function RemoveExtraSpaces(target) {
  // Remove multiple spaces between words
  return target.replace(/\s+/g, ' ');
}