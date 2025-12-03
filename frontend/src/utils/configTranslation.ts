// Utility function to get translated simulation config
export const getTranslatedConfig = (configId: string, t: (key: string) => string) => {
  const baseKey = `chemistry.${configId}`;
  
  return {
    name: t(`${baseKey}.name`),
    description: t(`${baseKey}.description`),
    longDescription: t(`${baseKey}.longDescription`),
    objectives: [
      t(`${baseKey}.objective1`),
      t(`${baseKey}.objective2`),
      t(`${baseKey}.objective3`),
      t(`${baseKey}.objective4`),
      ...(configId === 'lechatelier' || configId === 'reactionlab' ? [t(`${baseKey}.objective5`)] : [])
    ],
    simulationDetails: {
      howItWorks: t(`${baseKey}.howItWorks`),
      keyConcepts: [
        t(`${baseKey}.keyConcept1`),
        t(`${baseKey}.keyConcept2`),
        t(`${baseKey}.keyConcept3`),
        t(`${baseKey}.keyConcept4`),
        ...(configId === 'lechatelier' ? [t(`${baseKey}.keyConcept5`)] : []),
        ...(configId === 'reactionlab' ? [
          t(`${baseKey}.keyConcept5`),
          t(`${baseKey}.keyConcept6`),
          t(`${baseKey}.keyConcept7`)
        ] : [])
      ],
      controls: [
        t(`${baseKey}.control1`),
        t(`${baseKey}.control2`),
        t(`${baseKey}.control3`),
        t(`${baseKey}.control4`),
        ...(configId === 'diffusion' ? [] : [t(`${baseKey}.control5`)]),
        ...(configId === 'reactionlab' ? [
          t(`${baseKey}.control6`),
          t(`${baseKey}.control7`)
        ] : [])
      ],
      proTip: t(`${baseKey}.proTip`)
    }
  };
};
