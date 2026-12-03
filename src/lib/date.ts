const MS_PER_DAY = 1000 * 60 * 60 * 24;

const formatTime = (date: Date) => {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');

  let period;
  if (hours >= 12) {
    period = 'p.m';
  } else {
    period = 'a.m';
  }

  hours = hours % 12;
  if (hours === 0) {
    hours = 12;
  }

  return `${hours}:${minutes} ${period}`;
};

const formatPublished = (publishedAt: string) => {
  const date = new Date(publishedAt);
  const today = new Date();

  // Compare calendar days (at 00:00) so "Yesterday" means the previous
  // calendar day, not "24 hours ago".
  const publishedDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const currentDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const daysAgo = Math.round((currentDay.getTime() - publishedDay.getTime()) / MS_PER_DAY);

  // If the device clock is behind, a just-created post can end up "in the future"
  if (daysAgo <= 0) {
    return formatTime(date);
  } else if (daysAgo === 1) {
    return 'Yesterday';
  } else if (daysAgo < 7) {
    return `${daysAgo} days ago`;
  } else if (daysAgo < 30) {
    const weeksAgo = Math.floor(daysAgo / 7);

    if (weeksAgo === 1) {
      return '1 week ago';
    } else {
      return `${weeksAgo} weeks ago`;
    }
  } else {
    const monthsAgo = Math.floor(daysAgo / 30);

    if (monthsAgo === 1) {
      return '1 month ago';
    } else {
      return `${monthsAgo} months ago`;
    }
  }
};

export { formatPublished };
