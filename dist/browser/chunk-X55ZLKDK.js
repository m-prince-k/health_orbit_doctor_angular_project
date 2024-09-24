// src/app/shared/enum/role.ts
var Role;
(function(Role2) {
  Role2["superAdmin"] = "Super Admin";
  Role2["doctor"] = "Doctor";
  Role2["admin"] = "Admin";
  Role2["organisation"] = "Organization";
})(Role || (Role = {}));
var RoleCode;
(function(RoleCode2) {
  RoleCode2[RoleCode2["superAdmin"] = 0] = "superAdmin";
  RoleCode2[RoleCode2["Organisation"] = 1] = "Organisation";
  RoleCode2[RoleCode2["Doctor"] = 2] = "Doctor";
})(RoleCode || (RoleCode = {}));
var PendingStatusCode;
(function(PendingStatusCode2) {
  PendingStatusCode2[PendingStatusCode2["patient"] = 0] = "patient";
  PendingStatusCode2[PendingStatusCode2["transcript"] = 1] = "transcript";
  PendingStatusCode2[PendingStatusCode2["optimize"] = 2] = "optimize";
  PendingStatusCode2[PendingStatusCode2["summary"] = 3] = "summary";
  PendingStatusCode2[PendingStatusCode2["codes"] = 4] = "codes";
})(PendingStatusCode || (PendingStatusCode = {}));

export {
  Role,
  RoleCode
};
//# sourceMappingURL=chunk-X55ZLKDK.js.map
