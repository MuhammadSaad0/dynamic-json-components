import rules from "./json/rules-v1.json";
import { countries, states } from "./constants/country-and-state-codes";
import {subAreaOfInterests} from "./constants/ntee-subcodes"
type OrganizationSchema = {
  overallFundingAvailable?: number | null;

  description?: string | null;

  metrics?: {
    overallFundingAvailableUSD?: number | null;
  } | null;

  ein?: string | null;
  nteeCode?: string | null;
  established?: string | null;

  hqAddress?: string | null;
  website?: string | null;

  locationServed?: (string | null) | null;

  typesOfOrganizationsFunded?: (string | null) | null;

  typesOfProgramsFunded?: (string | null) | null;

  granteeSnapshots?:
    | {
        gaGrantId: string | null;
        granteeName?: string | null;
        year?: string | null;
        amountUsd?: number | null;
        purpose?: string | null;
      }[]
    | null;

  leadership?:
    | {
        name?: string | null;
        title?: string | null;
      }[]
    | null;

  organizationName?: string | null;
};

export function capitalizeAddress(address) {
  if (!address || typeof address !== "string") return address;

  const uppercaseWords = [
    "ST",
    "AVE",
    "BLVD",
    "RD",
    "DR",
    "LN",
    "CT",
    "PL",
    "WAY",
    "PKWY",
    "STE",
    "APT",
    "UNIT",
    "FL",
    "FLOOR",
    "NY",
    "CA",
    "TX",
    "FL",
    "IL",
    "PA",
    "OH",
    "GA",
    "NC",
    "MI",
    "NJ",
    "VA",
    "WA",
    "AZ",
    "MA",
    "TN",
    "IN",
    "MO",
    "MD",
    "WI",
    "CO",
    "MN",
    "SC",
    "AL",
    "LA",
    "KY",
    "OR",
    "OK",
    "CT",
    "IA",
    "MS",
    "AR",
    "KS",
    "UT",
    "NV",
    "NM",
    "WV",
    "NE",
    "ID",
    "HI",
    "NH",
    "ME",
    "RI",
    "MT",
    "DE",
    "SD",
    "ND",
    "AK",
    "VT",
    "WY",
    "DC",
  ];

  const directionalWords = [
    "N",
    "S",
    "E",
    "W",
    "NE",
    "NW",
    "SE",
    "SW",
    "NORTH",
    "SOUTH",
    "EAST",
    "WEST",
    "NORTHEAST",
    "NORTHWEST",
    "SOUTHEAST",
    "SOUTHWEST",
  ];

  return address
    .split(" ")
    .map((word) => {
      const cleanWord = word.replace(/[^\w]/g, "");

      if (
        uppercaseWords.includes(cleanWord) ||
        directionalWords.includes(cleanWord)
      ) {
        return word.toUpperCase();
      }

      if (/^\d+(ST|ND|RD|TH)$/i.test(cleanWord)) {
        return word.toUpperCase();
      }

      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

export function processLocationString(locationString) {
  let processedLocation = locationString;

  if (locationString.length === 3) {
    processedLocation = countries[locationString] || locationString;
  }
  if (locationString.length === 2) {
    processedLocation = states[locationString] || locationString;
  }

  return processedLocation;
}

function capitalizeEveryWordAndTrim(str) {
  if (!str || typeof str !== "string") return str;
  str = str.trimStart();
  return str.replace(/\b\w+/g, function (word) {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });
}
function capitalizeFirstLetterAndTrim(str) {
  if (!str || typeof str !== "string") return str;
  str = str.trimStart();
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function findNteeSubCodeLabel(str) {
  for(let i = 0; i < subAreaOfInterests.length; i++) {
    if(subAreaOfInterests[i].value == str) {
      return subAreaOfInterests[i].label
    }
  }
  return str
}

export function componentify(orgData: OrganizationSchema) {
  const dynamicJSON = [];
  let identifiersBlockJSON = structuredClone(rules.blocks.identifiers);
  let identifiersBlockJSONDirty = false;
  if (orgData.description) {
    let descriptionBlockJSON = rules.blocks.description;
    descriptionBlockJSON.components[0].content[0].data = [orgData.description];
    dynamicJSON.push(descriptionBlockJSON);
  }
  if (orgData.ein && orgData.ein.length > 0) {
    let identifiersTextComponentJSON = structuredClone(
      rules.components.identifiers.text
    );
    identifiersTextComponentJSON.content[0].data = ["EIN"];
    identifiersTextComponentJSON.content[1].data = [orgData.ein];

    identifiersBlockJSON.components.push(identifiersTextComponentJSON);

    identifiersBlockJSONDirty = true;
  }
  if (orgData.nteeCode && orgData.nteeCode.length > 0) {
    let identifiersTextComponentJSON = structuredClone(
      rules.components.identifiers.text
    );

    identifiersTextComponentJSON.content[0].data = ["NTEE"];
    identifiersTextComponentJSON.content[1].data = [findNteeSubCodeLabel(orgData.nteeCode)];

    identifiersBlockJSON.components.push(identifiersTextComponentJSON);

    identifiersBlockJSONDirty = true;
  }

  if (orgData.established && orgData.established.length > 0) {
    let identifiersTextComponentJSON = structuredClone(
      rules.components.identifiers.text
    );
    identifiersTextComponentJSON.content[0].data = ["Established"];
    identifiersTextComponentJSON.content[1].data = [orgData.established];

    identifiersBlockJSON.components.push(identifiersTextComponentJSON);

    identifiersBlockJSONDirty = true;
  }

  if (orgData.hqAddress && orgData.hqAddress.length > 0) {
    let identifiersTextComponentJSON = structuredClone(
      rules.components.identifiers.text
    );
    identifiersTextComponentJSON.content[0].data = ["Headquarters Address"];
    identifiersTextComponentJSON.content[1].data = [
      capitalizeAddress(orgData.hqAddress),
    ];
    identifiersBlockJSON.components.push(identifiersTextComponentJSON);

    identifiersBlockJSONDirty = true;
  }

  if (orgData.website && orgData.website.length > 0) {
    let identifiersLinkComponentJSON = structuredClone(
      rules.components.identifiers.link
    );

    identifiersLinkComponentJSON.content[0].data = ["Website"];
    identifiersLinkComponentJSON.content[1].data = [orgData.website];
    identifiersBlockJSON.components.push(identifiersLinkComponentJSON);

    identifiersBlockJSONDirty = true;
  }
  if (orgData.overallFundingAvailable && orgData.overallFundingAvailable > 0) {
    let identifiersTextComponentJSON = structuredClone(
      rules.components.identifiers.text
    );

    identifiersTextComponentJSON.content[0].data = [
      "Overall Funding Available",
    ];
    identifiersTextComponentJSON.content[1].data = [
      orgData.overallFundingAvailable,
    ];
    identifiersBlockJSON.components.push(identifiersTextComponentJSON);

    identifiersBlockJSONDirty = true;
  }
  if (identifiersBlockJSONDirty) {
    dynamicJSON.push(identifiersBlockJSON);
  }

  if (orgData.locationServed && orgData.locationServed.length > 0) {
    let locationsServedBlockJSON = rules.blocks.locationsServed;
    let splitLocations = orgData.locationServed.split(";");
    let resolvedLocations = splitLocations.map((location: string) => {
      return processLocationString(location);
    });
    locationsServedBlockJSON.components[0].content[0].data = resolvedLocations;
    dynamicJSON.push(locationsServedBlockJSON);
  }
  if (
    orgData.typesOfOrganizationsFunded &&
    orgData.typesOfOrganizationsFunded.length > 0
  ) {
    let typesOfOrganizationsFundedBlockJSON =
      rules.blocks.typesOfOrganizationsFunded;
    let resolvedTypesofOrgsFunded = orgData.typesOfOrganizationsFunded
      .split(";")
      .map((org: string) => {
        return capitalizeEveryWordAndTrim(org);
      });
    typesOfOrganizationsFundedBlockJSON.components[0].content[0].data =
      resolvedTypesofOrgsFunded;
    dynamicJSON.push(typesOfOrganizationsFundedBlockJSON);
  }
  if (
    orgData.typesOfProgramsFunded &&
    orgData.typesOfProgramsFunded.length > 0
  ) {
    let typesOfProgramsFundedBlockJSON = rules.blocks.typesOfProgramsFunded;
    let resolvedTypesofProgsFunded = orgData.typesOfProgramsFunded
      .split(";")
      .map((prog: string) => {
        return capitalizeEveryWordAndTrim(prog);
      });
    typesOfProgramsFundedBlockJSON.components[0].content[0].data =
      resolvedTypesofProgsFunded;
    dynamicJSON.push(typesOfProgramsFundedBlockJSON);
  }
  if (orgData.granteeSnapshots && orgData.granteeSnapshots.length > 0) {
    let grantSnapshotsBlockJSON = structuredClone(
      rules.blocks.granteeSnapshots
    );

    const latestYear = Math.max(
      ...orgData.granteeSnapshots
        .filter((snapshot) => snapshot.year && snapshot.amountUsd)
        .map((snapshot) => parseInt(snapshot.year))
    );

    const sortedSnapshots = [...orgData.granteeSnapshots]
      .filter(
        (snapshot) =>
          snapshot.year &&
          snapshot.amountUsd &&
          parseInt(snapshot.year) === latestYear
      )
      .sort((a, b) => b.amountUsd - a.amountUsd)
      .slice(0, 10);
    sortedSnapshots.forEach((snapshot) => {
      let granteeSnapshotSubBlockJSON = structuredClone(
        rules.subBlocks.granteeSnapshots
      );

      if (snapshot.granteeName && snapshot.granteeName.length > 0) {
        granteeSnapshotSubBlockJSON.components[0].content[0].data = [
          "Grantee: ",
        ];
        granteeSnapshotSubBlockJSON.components[0].content[1].data = [
          capitalizeEveryWordAndTrim(snapshot.granteeName),
        ];
      }
      if (snapshot.year && snapshot.year.length > 0) {
        granteeSnapshotSubBlockJSON.components[1].content[0].data = ["Year: "];
        granteeSnapshotSubBlockJSON.components[1].content[1].data = [
          snapshot.year,
        ];
      }
      if (snapshot.amountUsd && snapshot.amountUsd > 0) {
        granteeSnapshotSubBlockJSON.components[2].content[0].data = [
          "Amount: ",
        ];
        granteeSnapshotSubBlockJSON.components[2].content[1].data = [
          snapshot.amountUsd,
        ];
      }
      granteeSnapshotSubBlockJSON.components[3].content[0].data = ["Purpose: "];
      granteeSnapshotSubBlockJSON.components[3].content[1].data = [
        snapshot.purpose && snapshot.purpose.length > 0
          ? capitalizeFirstLetterAndTrim(snapshot.purpose)
          : "Unspecified",
      ];

      grantSnapshotsBlockJSON.subBlocks.push(granteeSnapshotSubBlockJSON);
    });

    dynamicJSON.push(grantSnapshotsBlockJSON);
  }
  if (orgData.leadership && orgData.leadership.length > 0) {
    let leadershipBlockJSON = rules.blocks.leadership;
    let leadershipArray = [];
    orgData.leadership.forEach((leader) => {
      leadershipArray.push(`${leader.name || ""}, (${leader.title || ""})`);
    });
    let resolvedLeadershipArray = leadershipArray.map((leader: string) => {
      return capitalizeEveryWordAndTrim(leader);
    });
    leadershipBlockJSON.components[0].content[0].data = resolvedLeadershipArray;
    dynamicJSON.push(leadershipBlockJSON);
  }
  return dynamicJSON;
}

console.log(JSON.stringify(componentify({
    "ein": "",
    "nteeCode": "B30",
    "established": "1916",
    "hqAddress": "1849 C Street NW, Washington, DC 20240, USA",
    "website": "https://www.nps.gov/",
    "organizationName": "National Park Service",
    "description": "Preserves unimpaired the natural and cultural resources and values of the National Park System for the enjoyment, education, and inspiration of this and future generations through cooperative efforts with partners to extend benefits of natural and cultural resource conservation and outdoor recreation throughout the nation.",
    "locationServed": "USA;DC;AL;AK;AZ;AR;CA;CO;CT;DE;FL;GA;HI;ID;IL;IN;IA;KS;KY;LA;ME;MD;MA;MI;MN;MS;MO;MT;NE;NV;NH;NJ;NM;NY;NC;ND;OH;OK;OR;PA;RI;SC;SD;TN;TX;UT;VT;VA;WA;WV;WI;WY;ASM;VIR;GUM;MNP",
    "typesOfOrganizationsFunded": "Federal government agencies; State and local government agencies; Nonprofit historic preservation organizations; Educational institutions and universities; Indigenous tribes and tribal organizations",
    "typesOfProgramsFunded": "Historic preservation and cultural heritage; Natural resource conservation and protection; Visitor services and educational programs; Infrastructure maintenance and development; Community engagement and partnership initiatives",
    "granteeSnapshots": [
      {
        "gaGrantId": "NPS-2024-CentennialChallenge-001",
        "granteeName": "Various National Park Partnerships",
        "year": "2024",
        "amountUsd": 15000000,
        "purpose": "Partnership projects leveraging private funds under the Centennial Challenge program for park improvements and conservation."
      }
    ],
    "leadership": [
      {
        "name": "Jessica Bowron",
        "title": "Acting Director"
      },
      {
        "name": "Frank Lands",
        "title": "Deputy Director, Operations"
      },
      {
        "name": "Aaron Dowe",
        "title": "Acting Deputy Director"
      }
    ]
  })))