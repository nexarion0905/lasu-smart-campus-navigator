export type PlaceCategory = "Campus" | "Academic";

export interface PlaceCoordinates {
  longitude: number;
  latitude: number;
}

export interface PlaceSource {
  name: string;
  url: string;
  recordId: string;
  accessedOn: string;
}

interface CampusPlaceBase {
  id: string;
  name: string;
  category: PlaceCategory;
  description: string;
  source?: PlaceSource;
}

export type VerifiedCampusPlace = CampusPlaceBase & {
  coordinates: PlaceCoordinates;
  verificationStatus: "verified";
};

export type ProvisionalCampusPlace = CampusPlaceBase & {
  coordinates: PlaceCoordinates | null;
  verificationStatus: "provisional";
};

export type UnverifiedCampusPlace = CampusPlaceBase & {
  coordinates: null;
  verificationStatus: "unverified";
};

export type CampusPlace =
  | VerifiedCampusPlace
  | ProvisionalCampusPlace
  | UnverifiedCampusPlace;

// LASU publications establish venue names and campuses only. The two inherited
// OSM points are references. No catalog entry is approved for a map pin.
export const campusPlaces: CampusPlace[] = [
  {
    id: "lasu-main-campus-osm-591396726",
    name: "Lagos State University, Ojo",
    category: "Campus",
    coordinates: { longitude: 3.19996, latitude: 6.47379 },
    description:
      "An OpenStreetMap campus feature. This is an approximate area reference, not a confirmed entrance or destination pin.",
    verificationStatus: "provisional",
    source: {
      name: "OpenStreetMap via Mapcarta",
      url: "https://mapcarta.com/W591396726",
      recordId: "way/591396726",
      accessedOn: "2026-10-28",
    },
  },
  {
    id: "lasu-school-transport-osm-1347307291",
    name: "School of Transport and Logistics",
    category: "Academic",
    coordinates: { longitude: 3.19805, latitude: 6.4743 },
    description:
      "An OpenStreetMap building associated with LASU. LASU has not confirmed its name, use, or exact location.",
    verificationStatus: "provisional",
    source: {
      name: "OpenStreetMap via Mapcarta",
      url: "https://mapcarta.com/W1347307291",
      recordId: "way/1347307291",
      accessedOn: "2026-10-28",
    },
  },
  {
    id: "lasu-ojo-buba-marwa-auditorium",
    name: "Buba Marwa Auditorium",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. Venue listed for undergraduate orientation and inaugural lectures. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · University Events",
      url: "https://lasu.edu.ng/home/events/",
      recordId: "local:events-2026-11-24-buba-marwa-auditorium",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-aderemi-makanjuola-lecture-theatre",
    name: "Aderemi Makanjuola Lecture Theatre",
    category: "Academic",
    coordinates: null,
    description:
      "Ojo campus. Listed for the 8th Research and Innovation Fair. LASU also uses Aderemi Makanjuola Lecture Hall. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · University Events",
      url: "https://lasu.edu.ng/home/events/",
      recordId: "local:events-2026-09-08-aderemi-makanjuola-lecture-theatre",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-education-3-in-1",
    name: "Faculty of Education 3-in-1 Building",
    category: "Academic",
    coordinates: null,
    description:
      "Ojo campus. The 3-in-1 Building, Faculty of Education, appears in a Sandwich Degree Programme screening notice. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · University Events",
      url: "https://lasu.edu.ng/home/events/",
      recordId: "local:events-2026-10-24-education-3-in-1",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-sanwo-olu-central-library",
    name: "Babajide Sanwo-Olu Central Library",
    category: "Academic",
    coordinates: null,
    description:
      "Ojo campus. The central library is the host building named in a part-time entrance exam notice. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · University Events",
      url: "https://lasu.edu.ng/home/events/",
      recordId: "local:events-2026-11-14-sanwo-olu-central-library",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-cbt-centre",
    name: "LASU CBT Centre",
    category: "Academic",
    coordinates: null,
    description:
      "Ojo campus. Computer-based testing venue listed at Babajide Sanwo-Olu Central Library for a part-time entrance exam. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · University Events",
      url: "https://lasu.edu.ng/home/events/",
      recordId: "local:events-2026-11-14-cbt-centre",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-fashola-senate-building",
    name: "Babatunde Raji Fashola Senate Building",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. The convocation programme lists the Senate Chamber on the first floor of this building. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · 29th and 30th convocation programme",
      url: "https://www.lasu.edu.ng/home/news/read.php?id=635",
      recordId: "local:news-635-2026-08-12-fashola-senate-building",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-sports-centre",
    name: "LASU Sports Centre",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. Listed for the convocation staff sports competition. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · 29th and 30th convocation programme",
      url: "https://www.lasu.edu.ng/home/news/read.php?id=635",
      recordId: "local:news-635-2026-08-12-sports-centre",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-badagry-gate",
    name: "Badagry Gate Entrance",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. Ojo gate listed for the convocation cultural day. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · 29th and 30th convocation programme",
      url: "https://www.lasu.edu.ng/home/news/read.php?id=635",
      recordId: "local:news-635-2026-08-14-badagry-gate",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-university-mosque",
    name: "University Mosque",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. Listed for the convocation Jumat service. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · 29th and 30th convocation programme",
      url: "https://www.lasu.edu.ng/home/news/read.php?id=635",
      recordId: "local:news-635-2026-08-14-university-mosque",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-chapel-of-light",
    name: "Chapel of Light",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. University Chapel listed for the convocation thanksgiving service. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · 29th and 30th convocation programme",
      url: "https://www.lasu.edu.ng/home/news/read.php?id=635",
      recordId: "local:news-635-2026-08-23-chapel-of-light",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-gbajabiamila-conference-centre",
    name: "Femi Gbajabiamila Conference Centre",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. Hosted the 2026 Industry Week main event. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · Industry Week 4.0",
      url: "https://www.lasu.edu.ng/home/news/read.php?id=689",
      recordId: "local:news-689-2026-12-10-gbajabiamila-conference-centre",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-ojo-health-centre",
    name: "LASU Health Centre",
    category: "Campus",
    coordinates: null,
    description:
      "Ojo campus. University Health Services lists this facility at the main campus. No emergency directions are available. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · University Health Services",
      url: "https://healthcenter.lasu.edu.ng/",
      recordId: "local:health-health-centre",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-epe-engineering-lecture-theatre",
    name: "Faculty of Engineering Lecture Theatre",
    category: "Academic",
    coordinates: null,
    description:
      "Epe campus. Listed for the 2026 engineering induction and oath-taking exercise. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · University Events",
      url: "https://lasu.edu.ng/home/events/",
      recordId: "local:events-2026-08-15-engineering-lecture-theatre",
      accessedOn: "2026-12-31",
    },
  },
  {
    id: "lasu-epe-olatunji-bello-auditorium",
    name: "Olatunji Bello Auditorium",
    category: "Campus",
    coordinates: null,
    description:
      "Epe campus. Listed for the Epe convocation awards ceremony. Entrance unconfirmed.",
    verificationStatus: "provisional",
    source: {
      name: "LASU · 29th and 30th convocation programme",
      url: "https://www.lasu.edu.ng/home/news/read.php?id=635",
      recordId: "local:news-635-2026-08-17-olatunji-bello-auditorium",
      accessedOn: "2026-12-31",
    },
  },
];

export function getVerifiedCampusPlaces(
  places: readonly CampusPlace[],
): VerifiedCampusPlace[] {
  return places.filter(
    (place): place is VerifiedCampusPlace =>
      place.verificationStatus === "verified",
  );
}

export function searchCampusPlaces(
  query: string,
  places: readonly CampusPlace[] = campusPlaces,
): CampusPlace[] {
  const normalizedQuery = query.trim().slice(0, 120).toLowerCase();
  if (!normalizedQuery) return [...places];

  return places.filter((place) =>
    [place.name, place.category, place.description].some((value) =>
      value.toLowerCase().includes(normalizedQuery),
    ),
  );
}
