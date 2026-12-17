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
var MaintenanceModel = /** @class */ (function () {
    function MaintenanceModel() {
        this.maintenanceModelId = null;
        this.name = null;
        this.metadata = null;
        this.scheduleEventId = null;
        this.denySecurityPolicyId = null;
        this.allowUserIds = null;
    }
    MaintenanceModel.getRegion = function (grn) {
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
    MaintenanceModel.getOwnerId = function (grn) {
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
    MaintenanceModel.getNamespaceName = function (grn) {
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
    MaintenanceModel.getMaintenanceName = function (grn) {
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
    MaintenanceModel.isValid = function (grn) {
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
    MaintenanceModel.createGrn = function (region, ownerId, namespaceName, maintenanceName) {
        return grnFormat
            .replace('{region}', region !== null && region !== void 0 ? region : '')
            .replace('{ownerId}', ownerId !== null && ownerId !== void 0 ? ownerId : '')
            .replace('{namespaceName}', namespaceName !== null && namespaceName !== void 0 ? namespaceName : '')
            .replace('{maintenanceName}', maintenanceName !== null && maintenanceName !== void 0 ? maintenanceName : '');
    };
    MaintenanceModel.prototype.getMaintenanceModelId = function () {
        return this.maintenanceModelId;
    };
    MaintenanceModel.prototype.setMaintenanceModelId = function (maintenanceModelId) {
        this.maintenanceModelId = maintenanceModelId;
        return this;
    };
    MaintenanceModel.prototype.withMaintenanceModelId = function (maintenanceModelId) {
        this.maintenanceModelId = maintenanceModelId;
        return this;
    };
    MaintenanceModel.prototype.getName = function () {
        return this.name;
    };
    MaintenanceModel.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    MaintenanceModel.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    MaintenanceModel.prototype.getMetadata = function () {
        return this.metadata;
    };
    MaintenanceModel.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    MaintenanceModel.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    MaintenanceModel.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    MaintenanceModel.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    MaintenanceModel.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    MaintenanceModel.prototype.getDenySecurityPolicyId = function () {
        return this.denySecurityPolicyId;
    };
    MaintenanceModel.prototype.setDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    MaintenanceModel.prototype.withDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    MaintenanceModel.prototype.getAllowUserIds = function () {
        return this.allowUserIds;
    };
    MaintenanceModel.prototype.setAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    MaintenanceModel.prototype.withAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    MaintenanceModel.fromDict = function (data) {
        if (data == undefined || data == null) {
            return null;
        }
        return new MaintenanceModel()
            .withMaintenanceModelId(data["maintenanceModelId"])
            .withName(data["name"])
            .withMetadata(data["metadata"])
            .withScheduleEventId(data["scheduleEventId"])
            .withDenySecurityPolicyId(data["denySecurityPolicyId"])
            .withAllowUserIds(data.allowUserIds ?
            data.allowUserIds.map(function (item) {
                return item;
            }) : null);
    };
    MaintenanceModel.prototype.toDict = function () {
        return {
            "maintenanceModelId": this.getMaintenanceModelId(),
            "name": this.getName(),
            "metadata": this.getMetadata(),
            "scheduleEventId": this.getScheduleEventId(),
            "denySecurityPolicyId": this.getDenySecurityPolicyId(),
            "allowUserIds": this.getAllowUserIds() ?
                this.getAllowUserIds().map(function (item) {
                    return item;
                }) : null,
        };
    };
    return MaintenanceModel;
}());
exports.default = MaintenanceModel;
//# sourceMappingURL=MaintenanceModel.js.map