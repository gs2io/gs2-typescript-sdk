"use strict";
/*
Copyright 2016 Game Server Services, Inc. or its affiliates. All Rights
Reserved.

Licensed under the Apache License, Version 2.0 (the "License").
You may not use this file except in compliance with the License.
A copy of the License is located at

 http://www.apache.org/licenses/LICENSE-2.0

or in the "license" file accompanying this file. This file is distributed
on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
express or implied. See the License for the specific language governing
permissions and limitations under the License.
 */
Object.defineProperty(exports, "__esModule", { value: true });
var grnFormat = "grn:gs2:{region}:{ownerId}:version:{namespaceName}:model:maintenance:{maintenanceName}";
var MaintenanceModelMaster = /** @class */ (function () {
    function MaintenanceModelMaster() {
        this.maintenanceModelId = null;
        this.name = null;
        this.description = null;
        this.metadata = null;
        this.scheduleEventId = null;
        this.denySecurityPolicyId = null;
        this.allowUserIds = null;
        this.createdAt = null;
        this.updatedAt = null;
        this.revision = null;
    }
    MaintenanceModelMaster.getRegion = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '(.*)')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{maintenanceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    MaintenanceModelMaster.getOwnerId = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '(.*)')
            .replace('{namespaceName}', '.*')
            .replace('{maintenanceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    MaintenanceModelMaster.getNamespaceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '(.*)')
            .replace('{maintenanceName}', '.*'));
        if (match) {
            return match[1];
        }
        return null;
    };
    MaintenanceModelMaster.getMaintenanceName = function (grn) {
        var match = grn.match(grnFormat
            .replace('{region}', '.*')
            .replace('{ownerId}', '.*')
            .replace('{namespaceName}', '.*')
            .replace('{maintenanceName}', '(.*)'));
        if (match) {
            return match[1];
        }
        return null;
    };
    MaintenanceModelMaster.isValid = function (grn) {
        if (this.getRegion(grn) == null || this.getRegion(grn) === '') {
            return false;
        }
        if (this.getOwnerId(grn) == null || this.getOwnerId(grn) === '') {
            return false;
        }
        if (this.getNamespaceName(grn) == null || this.getNamespaceName(grn) === '') {
            return false;
        }
        if (this.getMaintenanceName(grn) == null || this.getMaintenanceName(grn) === '') {
            return false;
        }
        return true;
    };
    MaintenanceModelMaster.createGrn = function (region, ownerId, namespaceName, maintenanceName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{maintenanceName}', maintenanceName !== null && maintenanceName !== void 0 ? maintenanceName : '');
    };
    MaintenanceModelMaster.prototype.getMaintenanceModelId = function () {
        return this.maintenanceModelId;
    };
    MaintenanceModelMaster.prototype.setMaintenanceModelId = function (maintenanceModelId) {
        this.maintenanceModelId = maintenanceModelId;
        return this;
    };
    MaintenanceModelMaster.prototype.withMaintenanceModelId = function (maintenanceModelId) {
        this.maintenanceModelId = maintenanceModelId;
        return this;
    };
    MaintenanceModelMaster.prototype.getName = function () {
        return this.name;
    };
    MaintenanceModelMaster.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    MaintenanceModelMaster.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    MaintenanceModelMaster.prototype.getDescription = function () {
        return this.description;
    };
    MaintenanceModelMaster.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    MaintenanceModelMaster.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    MaintenanceModelMaster.prototype.getMetadata = function () {
        return this.metadata;
    };
    MaintenanceModelMaster.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    MaintenanceModelMaster.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    MaintenanceModelMaster.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    MaintenanceModelMaster.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    MaintenanceModelMaster.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    MaintenanceModelMaster.prototype.getDenySecurityPolicyId = function () {
        return this.denySecurityPolicyId;
    };
    MaintenanceModelMaster.prototype.setDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    MaintenanceModelMaster.prototype.withDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    MaintenanceModelMaster.prototype.getAllowUserIds = function () {
        return this.allowUserIds;
    };
    MaintenanceModelMaster.prototype.setAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    MaintenanceModelMaster.prototype.withAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    MaintenanceModelMaster.prototype.getCreatedAt = function () {
        return this.createdAt;
    };
    MaintenanceModelMaster.prototype.setCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    MaintenanceModelMaster.prototype.withCreatedAt = function (createdAt) {
        this.createdAt = createdAt;
        return this;
    };
    MaintenanceModelMaster.prototype.getUpdatedAt = function () {
        return this.updatedAt;
    };
    MaintenanceModelMaster.prototype.setUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    MaintenanceModelMaster.prototype.withUpdatedAt = function (updatedAt) {
        this.updatedAt = updatedAt;
        return this;
    };
    MaintenanceModelMaster.prototype.getRevision = function () {
        return this.revision;
    };
    MaintenanceModelMaster.prototype.setRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    MaintenanceModelMaster.prototype.withRevision = function (revision) {
        this.revision = revision;
        return this;
    };
    MaintenanceModelMaster.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new MaintenanceModelMaster()
            .withMaintenanceModelId(data["maintenanceModelId"])
            .withName(data["name"])
            .withDescription(data["description"])
            .withMetadata(data["metadata"])
            .withScheduleEventId(data["scheduleEventId"])
            .withDenySecurityPolicyId(data["denySecurityPolicyId"])
            .withAllowUserIds(data.allowUserIds ?
            data.allowUserIds.map(function (item) {
                return item;
            }) : null)
            .withCreatedAt(data["createdAt"])
            .withUpdatedAt(data["updatedAt"])
            .withRevision(data["revision"]);
    };
    MaintenanceModelMaster.prototype.toDict = function () {
        return {
            "maintenanceModelId": this.getMaintenanceModelId(),
            "name": this.getName(),
            "description": this.getDescription(),
            "metadata": this.getMetadata(),
            "scheduleEventId": this.getScheduleEventId(),
            "denySecurityPolicyId": this.getDenySecurityPolicyId(),
            "allowUserIds": this.getAllowUserIds() ?
                this.getAllowUserIds().map(function (item) {
                    return item;
                }) : null,
            "createdAt": this.getCreatedAt(),
            "updatedAt": this.getUpdatedAt(),
            "revision": this.getRevision(),
        };
    };
    return MaintenanceModelMaster;
}());
exports.default = MaintenanceModelMaster;
//# sourceMappingURL=MaintenanceModelMaster.js.map