class ResourceServiceImpl {
  async getVideos(subjectId: string) {
    const res = await fetch(`/resources/${subjectId}/videos.json`);
    if (!res.ok) return null;
    return await res.json();
  }
  async getDocs(subjectId: string) {
    const res = await fetch(`/resources/${subjectId}/docs.json`);
    if (!res.ok) return null;
    return await res.json();
  }
  async getExercises(subjectId: string) {
    const res = await fetch(`/resources/${subjectId}/exercises.json`);
    if (!res.ok) return null;
    return await res.json();
  }
}
export const ResourceService = new ResourceServiceImpl();
