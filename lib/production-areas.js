// Production areas (which Production sub-category pages show a project) are four tick boxes in Pages CMS, one per
// area. This turns them into the `productionAreas` list the templates filter on. An older file with only the
// `productionAreas` list (or a single value) still works.
export const AREAS = {
  areaMedtechVideo: "medtech-video",
  areaHospitalVideo: "hospital-video",
  areaLive: "live",
  areaImmersive: "immersive-interactive",
};

export function withProductionAreas(item) {
  const hasTicks = Object.keys(AREAS).some((k) => k in item);
  let areas;
  if (hasTicks) {
    areas = Object.entries(AREAS).filter(([k]) => item[k] === true).map(([, v]) => v);
  } else {
    const old = item.productionAreas;
    areas = Array.isArray(old) ? old.filter(Boolean) : old ? [old] : [];
  }
  return { ...item, productionAreas: areas };
}
