import type { CurriculumV2, ResolvedDay, ResolvedSubject, ResourcePlaylist } from '../types';

/**
 * CurriculumResolver
 * Fetches the curriculum references and merges them with the actual resources.
 */
export class CurriculumResolver {
  private static async fetchJson<T>(path: string): Promise<T> {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Failed to load ${path}`);
    return res.json();
  }

  static async resolveDay(month: number, week: number, day: number): Promise<ResolvedDay> {
    // 1. Fetch Curriculum Layer
    const monthStr = month.toString().padStart(2, '0');
    const weekStr = week.toString().padStart(2, '0');
    const dayStr = day.toString().padStart(3, '0');

    const curriculumPath = `/curriculum/month${monthStr}/week${weekStr}/day${dayStr}.json`;
    const curriculum = await this.fetchJson<CurriculumV2>(curriculumPath);

    // 2. Resolve all subjects concurrently
    const resolvedSubjects = await Promise.all(
      curriculum.subjects.map(async (subjectRef) => {
        const resourcePath = `/resources/${subjectRef.id}/${subjectRef.resource}.json`;
        const resourceData = await this.fetchJson<ResourcePlaylist>(resourcePath).catch(() => null);

        // Build Resolved Videos
        const resolvedVideos = (resourceData ? resourceData.videos : []).map(vid => {
          const ref = subjectRef.videos.find(v => v.videoId === vid.id);
          if (!ref) return null;

          return {
            video: vid,
            doc: undefined, // Mocked for now
            starterCode: ref.starterCodeId ? `# Starter Code for ${vid.title}\nprint("Hello ${vid.title}")` : undefined, // Mocked for now
            practice: undefined // Mocked for now
          };
        }).filter(v => v !== null) as any[];

        return {
          id: subjectRef.id,
          name: subjectRef.id.toUpperCase(),
          resourceTitle: resourceData ? resourceData.title : subjectRef.resource,
          videos: resolvedVideos,
          project: undefined,
          mentorPrompt: subjectRef.mentor
        } as ResolvedSubject;
      })
    );

    // 3. Return Merged Output
    return {
      day: curriculum.day,
      mission: curriculum.mission,
      estimatedHours: curriculum.estimatedHours,
      subjects: resolvedSubjects
    };
  }
}
