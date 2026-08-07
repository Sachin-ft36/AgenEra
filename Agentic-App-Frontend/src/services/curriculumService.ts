export const resolveDay = async (monthId: string, weekId: string, dayId: string, subjectId: string) => {
  const timestamp = new Date().getTime();
  
  // 1. Fetch the day index
  const dayRes = await fetch(`/curriculum/months/${monthId}/${weekId}/${dayId}.json?t=${timestamp}`);
  if (!dayRes.ok) throw new Error("Day not found");
  const dayJson = await dayRes.json();
  
  return {
    dayData: dayJson,
    videos: [],
    docs: [],
    exercises: {},
    mentor: {}
  };
};
