import { describe, expect, it } from "vitest";
import evidence from "../../docs/destination-evidence.json";
import {
  campusPlaces,
  getVerifiedCampusPlaces,
  searchCampusPlaces,
  type CampusPlace,
} from "./campus-places";

describe("campus place data", () => {
  it("keeps all 16 unique, sourced destinations provisional", () => {
    const ids = campusPlaces.map((place) => place.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(campusPlaces).toHaveLength(16);
    expect(new Set(campusPlaces.map((place) => place.name)).size).toBe(16);
    expect(new Set(campusPlaces.map((place) => place.source?.recordId)).size).toBe(16);
    for (const place of campusPlaces) {
      expect(place.name.length).toBeGreaterThan(0);
      expect(place.category.length).toBeGreaterThan(0);
      expect(place.verificationStatus).toBe("provisional");
      expect(place.source?.url).toMatch(/^https:\/\//);
      expect(place.source?.recordId).toBeTruthy();

      if (place.coordinates) {
        expect(place.coordinates.longitude).toBeGreaterThanOrEqual(-180);
        expect(place.coordinates.longitude).toBeLessThanOrEqual(180);
        expect(place.coordinates.latitude).toBeGreaterThanOrEqual(-90);
        expect(place.coordinates.latitude).toBeLessThanOrEqual(90);
      }
    }
  });

  it("preserves only the two inherited OSM reference points", () => {
    expect(campusPlaces.filter((place) => place.coordinates !== null).map(
      ({ id, coordinates }) => ({ id, coordinates }),
    )).toEqual([
      {
        id: "lasu-main-campus-osm-591396726",
        coordinates: { longitude: 3.19996, latitude: 6.47379 },
      },
      {
        id: "lasu-school-transport-osm-1347307291",
        coordinates: { longitude: 3.19805, latitude: 6.4743 },
      },
    ]);
  });

  it("links every listing to consistent evidence without approving a point", () => {
    expect(evidence).toHaveLength(campusPlaces.length);
    for (const place of campusPlaces) {
      const row = evidence.find((entry) => entry.id === place.id);
      expect(row).toMatchObject({
        name: place.name,
        category: place.category,
        verificationStatus: place.verificationStatus,
        sourceName: place.source?.name,
        sourceUrl: place.source?.url,
        recordId: place.source?.recordId,
        accessedOn: place.source?.accessedOn,
        missingCoordinates: place.coordinates === null,
        fieldChecked: false,
        entranceConfirmed: false,
        lasuPointApproved: false,
        pinEligible: false,
      });
      expect(row?.locator).toBeTruthy();
      expect(row?.fieldCheck).toBeTruthy();
    }
  });

  it("keeps 12 Ojo and 2 Epe LASU additions coordinate-free", () => {
    const additions = evidence.filter((row) => row.evidenceClass !== "inherited_osm");
    expect(additions).toHaveLength(14);
    expect(additions.filter((row) => row.campus === "Ojo")).toHaveLength(12);
    expect(additions.filter((row) => row.campus === "Epe")).toHaveLength(2);
    for (const row of additions) {
      const place = campusPlaces.find((entry) => entry.id === row.id);
      expect(place?.coordinates).toBeNull();
      expect(place?.description).toContain(row.campus + " campus");
      expect(new URL(row.sourceUrl).hostname).toMatch(/(^|\.)lasu\.edu\.ng$/);
    }
  });

  it("excludes provisional points and unverified places from map results", () => {
    const verifiedPlace: CampusPlace = {
      id: "synthetic-verified-test-place",
      name: "Synthetic Verified Test Place",
      category: "Academic",
      coordinates: { longitude: -122.4194, latitude: 37.7749 },
      description: "Synthetic fixture used only to test verified-place filtering.",
      verificationStatus: "verified",
    };
    const unverifiedPlace: CampusPlace = {
      id: "unverified-place",
      name: "Unverified Place",
      category: "Campus",
      coordinates: null,
      description: "No confirmed location.",
      verificationStatus: "unverified",
    };

    expect(getVerifiedCampusPlaces([...campusPlaces, verifiedPlace, unverifiedPlace])).toEqual([
      verifiedPlace,
    ]);
    expect(getVerifiedCampusPlaces(campusPlaces)).toEqual([]);
  });
});

describe("searchCampusPlaces", () => {
  it("returns all places for an empty or whitespace-only query", () => {
    expect(searchCampusPlaces("")).toHaveLength(campusPlaces.length);
    expect(searchCampusPlaces("   ")).toHaveLength(campusPlaces.length);
  });

  it("matches place names, categories, and descriptions without case sensitivity", () => {
    expect(searchCampusPlaces("LAGOS state").map((place) => place.id)).toContain(campusPlaces[0].id);
    expect(searchCampusPlaces("academic").map((place) => place.id)).toContain(campusPlaces[1].id);
    expect(searchCampusPlaces("approximate area").map((place) => place.id)).toContain(campusPlaces[0].id);
  });

  it("finds every destination by name", () => {
    for (const place of campusPlaces) {
      expect(searchCampusPlaces(place.name)).toContain(place);
    }
  });

  it.each([
    ["  bUbA Marwa  ", "lasu-ojo-buba-marwa-auditorium"],
    ["Aderemi Makanjuola", "lasu-ojo-aderemi-makanjuola-lecture-theatre"],
    ["3-in-1", "lasu-ojo-education-3-in-1"],
    ["CBT", "lasu-ojo-cbt-centre"],
  ])("matches %s to the expected entry", (query, id) => {
    expect(searchCampusPlaces(query).map((place) => place.id)).toEqual([id]);
  });

  it("finds both library destinations without sharing a point", () => {
    const results = searchCampusPlaces("library");
    expect(results.map((place) => place.id)).toEqual([
      "lasu-ojo-sanwo-olu-central-library",
      "lasu-ojo-cbt-centre",
    ]);
    expect(evidence.find((row) => row.id === results[1].id)?.parentId).toBe(results[0].id);
    expect(results.every((place) => place.coordinates === null)).toBe(true);
  });

  it("keeps Epe search results distinct from Ojo", () => {
    expect(searchCampusPlaces("Epe").map((place) => place.id)).toEqual([
      "lasu-epe-engineering-lecture-theatre",
      "lasu-epe-olatunji-bello-auditorium",
    ]);
    expect(searchCampusPlaces("Ojo")).toHaveLength(13);
  });

  it("trims queries and returns an empty list for unmatched or empty data", () => {
    expect(searchCampusPlaces("  transport  ")).toHaveLength(1);
    expect(searchCampusPlaces("no such venue xyz")).toEqual([]);
    expect(searchCampusPlaces("library", [])).toEqual([]);
  });
});
