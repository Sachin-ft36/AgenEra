export const stripEmojis = (str: string): string => {
  if (!str) return '';
  return str
    // Strip actual Emoji symbols ONLY (Rockets, Stopwatches, Keycaps, Symbols)
    .replace(/[\u{1F300}-\u{1F9FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F004}\u{1F0CF}\u{1F170}-\u{1F251}\u23F1\u23F0\u231A\u231B]+/gu, '')
    .replace(/️⃣/g, '')
    .trim();
};

export const resolveDay = async (monthId: string, weekId: string, dayId: string, _subjectId: string) => {
  const timestamp = new Date().getTime();
  
  const getWeekId = (dId: string) => {
    const num = parseInt(dId.replace(/\D/g, ''), 10) || 1;
    if (num <= 7) return 'week01';
    if (num <= 14) return 'week02';
    if (num <= 21) return 'week03';
    return 'week04';
  };

  const computedWeek = getWeekId(dayId);
  const effectiveWeekId = weekId && weekId !== 'week01' ? weekId : computedWeek;

  let dayRes = await fetch(`/curriculum/months/${monthId}/${effectiveWeekId}/${dayId}.json?t=${timestamp}`);
  if (!dayRes.ok) {
    dayRes = await fetch(`/curriculum/months/${monthId}/${computedWeek}/${dayId}.json?t=${timestamp}`);
  }
  
  if (!dayRes.ok) throw new Error(`Day ${dayId} content file not found`);
  const dayJson = await dayRes.json();

  if (dayJson && Array.isArray(dayJson.missions)) {
    dayJson.missions = dayJson.missions.map((m: any) => ({
      ...m,
      title: stripEmojis(m.title),
      tasks: Array.isArray(m.tasks) ? m.tasks.map((t: any) => ({
        ...t,
        title: stripEmojis(t.title),
        name: t.name ? stripEmojis(t.name) : t.name,
        content: t.content ? t.content.replace(/[\u23F1\u23F0\u231A\u231B]️?/g, '') : t.content
      })) : []
    }));
  }
  
  return {
    dayData: dayJson,
    videos: [],
    docs: [],
    exercises: {},
    mentor: {}
  };
};
