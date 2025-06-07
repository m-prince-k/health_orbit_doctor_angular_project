// src/app/shared/enum/role.ts
var Role;
(function(Role2) {
  Role2["ROLE_S_A"] = "Super Admin";
  Role2["ROLE_D"] = "Doctor";
  Role2["ROLE_A"] = "Admin";
  Role2["ROLE_O"] = "Organization";
  Role2["ROLE_S"] = "Sales";
  Role2["ROLE_N"] = "Consultant Nurse";
})(Role || (Role = {}));
var RoleCode;
(function(RoleCode2) {
  RoleCode2[RoleCode2["ROLE_A"] = 0] = "ROLE_A";
  RoleCode2[RoleCode2["ROLE_O"] = 1] = "ROLE_O";
  RoleCode2[RoleCode2["ROLE_D"] = 2] = "ROLE_D";
  RoleCode2[RoleCode2["ROLE_S"] = 3] = "ROLE_S";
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
