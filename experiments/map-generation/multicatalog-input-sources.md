# Multi-catalog experimental input

{
  "counts": {
    "planet": 1343,
    "star": 3865,
    "pulsar": 2408,
    "bh": 69,
    "snr": 71
  },
  "provenance": {
    "planet": "bb2d6c917f0cf5b3c571d8b447c6fc3177613a7d",
    "star": "df70052e65c55f170396da877bf3adeb2b4cf589",
    "pulsar": "ccd91a4e4926367c32d81931179c28e83c12198f",
    "bh": "e948af88bbd1a445344b160fe660b3898c9018a6"
  },
  "reject": {
    "planet": 457,
    "pulsar": 390,
    "bh": 3
  }
}

Coordinates are Sun-centered Galactic Cartesian in light years; distance estimates are not exact measurements. Sources:
- NASA Exoplanet Archive historical snapshot (2023), https://github.com/leoybkim/exoplanet/blob/main/data/exoplanet_dataset.csv, lines 2–301, 901–1200, 1801–2100, 2701–3000, 3601–3900, 4501–4800. One row per hostname, glon/glat/sy_dist (pc). This repeats the previous benchmark sample.
- HYG v3, David Nash/Astronexus (Hipparcos, Yale Bright Star, Gliese), https://github.com/EnguerranVidal/HYG-STAR-MAP/blob/master/hygdatav3.csv, sampled lines 2–1001 and 20001–21000, 40001–41000, 60001–61000, 80001–81000, 100001–101000; 400–80,000 ly, excludes matching HD/HIP identifiers from planetary sample. HYG-derived fields are attributed to Astronexus and distributed under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/); modifications include subsampling, coordinate transformation and column selection. See https://github.com/astronexus/HYG-Database. This is not a Gaia-complete sample.
- ATNF Pulsar Catalogue v1.64 historical mirror https://github.com/GrahamDoskoch/PulsarOfTheDay/blob/main/psrcat.db, Manchester et al. 2005 AJ 129 1993, https://www.atnf.csiro.au/research/pulsar/psrcat/; use DIST_A when positive else DIST_DM (kpc), RAJ/DECJ required, skip missing values. DM distances are model estimates, not direct measurements.
- Olivera-Nieto et al. (2026), https://arxiv.org/abs/2607.06360, https://github.com/LauraOlivera/x-ray-binary-catalog/blob/main/BHXRB_candidate_table_OliveraNieto2026.ecsv. Combines WATCHDOG, BlackCAT and XRBCat. Only class A (dynamically confirmed) and B (likely) with positive distance. Class is retained in detail; not all are confirmed black holes.
- Ranasinghe & Leahy (2022), Distances, Radial Distribution and Total Number of Galactic Supernova Remnants, ApJ 940 63, DOI 10.3847/1538-4357/ac940a, https://arxiv.org/pdf/2209.04570, Table 1 pages 13 and 15 of preprint. Manually transcribed 71 point estimates, revised if available else literature; excludes flagged uncertain and range/limit-only objects. CC BY 4.0. Not the complete catalogue.
- Equatorial coordinates transformed using standard ICRS-to-Galactic rotation. pc × 3.26156; kpc × 3261.56. Cap 80,000 ly; no uncertainty propagation. Deduplication within category and limited HD/HIP crossmatch only; cross-category associations (e.g. pulsar within SNR) not fully resolved. Input is a deliberately incomplete, nonrepresentative experimental sample, not the production catalog.
