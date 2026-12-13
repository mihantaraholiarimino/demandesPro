export const reference = (demande) =>
  `DEM-${new Date(demande.created_at).getFullYear()}-${String(demande.id).padStart(3, '0')}`