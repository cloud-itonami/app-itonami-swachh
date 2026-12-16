<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-swachh — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-swachh-v1`
- **Display Name**: Swachh Waste Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `swachhWasteOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `swachhWasteOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CollectionZone` (PK: `entityId`) — A geographic ward or zone assigned for municipal waste collection.
- `CollectionRoute` (PK: `entityId`) — A planned route for waste collection vehicles within a zone.
- `WasteShipment` (PK: `entityId`) — A dispatched shipment of sorted or raw waste to a recycling vendor.
- `RecyclingVendor` (PK: `entityId`) — An external vendor that processes received waste shipments.
- `WasteBacklogReport` (PK: `entityId`) — A report documenting accumulated uncollected waste in a zone.
- `GovernanceApproval` (PK: `entityId`) — A human-in-the-loop approval record for AI-drafted operational decisions.
