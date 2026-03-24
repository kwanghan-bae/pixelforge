// Tree DNA Presets
// Defines the visual characteristics of different tree species.

/**
 * 나무 종류별 시각적 특징을 정의하는 DNA 프리셋 모음입니다.
 * 줄기(trunk)와 수관(canopy)의 스타일, 밀도, 색상 등을 설정합니다.
 */
export const TREE_PRESETS = {
    oak: {
        trunk: { style: 'wobbly', width: 2.5, color: 'wood', taper: true },
        canopy: { style: 'blobCluster', density: 'high', color: 'leaf_oak' }
    },
    pine: {
        trunk: { style: 'straight', width: 1.5, color: 'wood', taper: false },
        canopy: { style: 'triangleLayered', density: 'medium', color: 'leaf_pine' }
    },
    willow: { // Existing placeholder mapping
        trunk: { style: 'wobbly', width: 2.0, color: 'wood', taper: true },
        canopy: { style: 'blobCluster', density: 'medium', color: 'leaf_oak' } // Reuse oak style for now
    },
    // New Types
    bamboo: {
        trunk: {
            style: 'multiStem',
            width: 1,
            count: { min: 3, max: 5 },
            color: 'leaf_pine', // Bamboo is green 
            segmented: true,
            segmentHeight: 4
        },
        canopy: { style: 'sparseLeaves', density: 'low', color: 'leaf_pine' }
    },
    palm: {
        trunk: {
            style: 'curved',
            width: 2,
            color: 'wood',
            texture: 'rough',
            curve: 5 // Max curve offset
        },
        canopy: { style: 'starBurst', density: 'medium', color: 'leaf_oak' } // Using light green
    }
};
