class UnlockEngineImpl {
  
  /**
   * Evaluates if a specific module/topic should be unlocked based on progress.
   */
  canUnlockModule(moduleName: string, userProgressMap: Record<string, number>): boolean {
    // Example Rule: DSA requires Python to be 100% complete
    if (moduleName === 'dsa') {
      return (userProgressMap['python'] || 0) >= 100;
    }
    
    if (moduleName === 'sql') {
      return (userProgressMap['dsa'] || 0) >= 100;
    }

    return true; // default open
  }
}

export const UnlockEngine = new UnlockEngineImpl();
