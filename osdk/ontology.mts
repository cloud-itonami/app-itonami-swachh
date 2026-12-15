import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-swachh under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCollectionZone = defineObject({
  apiName: "CollectionZone",
  displayName: "Collection Zone",
  pluralDisplayName: "Collection Zones",
  description: "A geographic ward or zone within an urban municipality assigned for waste collection operations.",
  primaryKeyPropertyApiName: "zoneId",
  titlePropertyApiName: "zoneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    zoneId: str(),
    zoneName: str(),
    municipalityCode: str(),
    populationEstimate: int(),
    areaSqKm: dbl(),
    isActive: bool(),
    lastUpdated: ts(),
    routeId: str(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRoute = defineObject({
  apiName: "CollectionRoute",
  displayName: "Collection Route",
  pluralDisplayName: "Collection Routes",
  description: "A planned route for waste-collection vehicles within a zone, with priority and frequency scheduling.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    priorityLevel: int(),
    frequencyPerDay: int(),
    estimatedDurationMin: int(),
    vehicleCapacityTonnes: dbl(),
    isActive: bool(),
    zoneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasteShipment = defineObject({
  apiName: "WasteShipment",
  displayName: "Waste Shipment",
  pluralDisplayName: "Waste Shipments",
  description: "A shipment of sorted or unsorted waste from a collection point to a recycling vendor or processing facility.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    vendorName: str(),
    wasteCategory: str(),
    weightTonnes: dbl(),
    dispatchDate: ts(),
    isApproved: bool(),
    aiDrafted: bool(),
    approvalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceApproval = defineObject({
  apiName: "GovernanceApproval",
  displayName: "Governance Approval",
  pluralDisplayName: "Governance Approvals",
  description: "A human approval record for an AI-drafted intervention such as a route change or shipment recommendation.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    approverRole: str(),
    decision: str(),
    rationale: str(),
    approvalTimestamp: ts(),
    isOverridden: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecyclingVendor = defineObject({
  apiName: "RecyclingVendor",
  displayName: "Recycling Vendor",
  pluralDisplayName: "Recycling Vendors",
  description: "An external recycling or waste-processing vendor that receives shipments from municipal collection operations.",
  primaryKeyPropertyApiName: "vendorId",
  titlePropertyApiName: "vendorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vendorId: str(),
    vendorName: str(),
    processingCapacityTonnes: dbl(),
    certificationLevel: str(),
    contractExpiry: ts(),
    isActive: bool(),
    shipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasteBacklogReport = defineObject({
  apiName: "WasteBacklogReport",
  displayName: "Waste Backlog Report",
  pluralDisplayName: "Waste Backlog Reports",
  description: "An analysis report derived from the junkan system-dynamics actor, describing waste backlog conditions and vicious-cycle indicators.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    zoneId: str(),
    backlogTonnes: dbl(),
    viciousCycleScore: dbl(),
    generatedAt: ts(),
    isActionable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkZoneContainsRoute = defineLink({
  apiName: "zoneContainsRoute",
  one: {
    object: objCollectionZone,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRoute,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "zoneId",
});

export const linkRouteServesZone = defineLink({
  apiName: "routeServesZone",
  one: {
    object: objCollectionRoute,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionZone,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkShipmentToVendor = defineLink({
  apiName: "shipmentToVendor",
  one: {
    object: objWasteShipment,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecyclingVendor,
    metadata: {
      apiName: "vendor",
      displayName: "vendor",
      pluralDisplayName: "vendor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shipmentId",
});

export const linkApprovalForShipment = defineLink({
  apiName: "approvalForShipment",
  one: {
    object: objGovernanceApproval,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasteShipment,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const linkReportCoversZone = defineLink({
  apiName: "reportCoversZone",
  one: {
    object: objWasteBacklogReport,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionZone,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const actionAdjustRoutePriority = defineCreateObjectAction({
  objectType: objCollectionRoute,
  apiName: "adjust-route-priority",
  displayName: "Adjust Route Priority",
  description: "Changes the priority level of a collection route based on backlog analysis or operational need. Requires governance approval if AI-drafted.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeName: reqStr(),
    priorityLevel: reqInt(),
    frequencyPerDay: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchWasteShipment = defineCreateObjectAction({
  objectType: objWasteShipment,
  apiName: "dispatch-waste-shipment",
  displayName: "Dispatch Waste Shipment",
  description: "Creates or updates a waste shipment record for transport to a recycling vendor. AI-drafted shipments require human approval before dispatch.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    vendorName: reqStr(),
    wasteCategory: reqStr(),
    weightTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceApproval,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Records a human approval or rejection decision on an AI-drafted intervention.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    approverRole: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCollectionZone = defineCreateObjectAction({
  objectType: objCollectionZone,
  apiName: "activate-collection-zone",
  displayName: "Activate Collection Zone",
  description: "Activates or deactivates a collection zone for waste collection operations.",
  status: "active",
  parameterConfiguration: {
    zoneId: reqStr(),
    zoneName: reqStr(),
    municipalityCode: reqStr(),
    populationEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagBacklogReport = defineCreateObjectAction({
  objectType: objWasteBacklogReport,
  apiName: "flag-backlog-report",
  displayName: "Flag Backlog Report",
  description: "Marks a waste backlog report as actionable to trigger intervention workflow.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    zoneId: reqStr(),
    backlogTonnes: reqDbl(),
    viciousCycleScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
