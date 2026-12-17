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
var UpdateMaintenanceModelMasterRequest = /** @class */ (function () {
    function UpdateMaintenanceModelMasterRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.maintenanceName = null;
        this.description = null;
        this.metadata = null;
        this.scheduleEventId = null;
        this.denySecurityPolicyId = null;
        this.allowUserIds = null;
    }
    UpdateMaintenanceModelMasterRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getMaintenanceName = function () {
        return this.maintenanceName;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getDescription = function () {
        return this.description;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getMetadata = function () {
        return this.metadata;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getDenySecurityPolicyId = function () {
        return this.denySecurityPolicyId;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.getAllowUserIds = function () {
        return this.allowUserIds;
    };
    UpdateMaintenanceModelMasterRequest.prototype.setAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.prototype.withAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    UpdateMaintenanceModelMasterRequest.fromDict = function (data) {
        return new UpdateMaintenanceModelMasterRequest()
            .withNamespaceName(data["namespaceName"])
            .withMaintenanceName(data["maintenanceName"])
            .withDescription(data["description"])
            .withMetadata(data["metadata"])
            .withScheduleEventId(data["scheduleEventId"])
            .withDenySecurityPolicyId(data["denySecurityPolicyId"])
            .withAllowUserIds(data.allowUserIds ?
            data.allowUserIds.map(function (item) {
                return item;
            }) : null);
    };
    UpdateMaintenanceModelMasterRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "maintenanceName": this.getMaintenanceName(),
            "description": this.getDescription(),
            "metadata": this.getMetadata(),
            "scheduleEventId": this.getScheduleEventId(),
            "denySecurityPolicyId": this.getDenySecurityPolicyId(),
            "allowUserIds": this.getAllowUserIds() ?
                this.getAllowUserIds().map(function (item) {
                    return item;
                }) : null,
        };
    };
    return UpdateMaintenanceModelMasterRequest;
}());
exports.default = UpdateMaintenanceModelMasterRequest;
//# sourceMappingURL=UpdateMaintenanceModelMasterRequest.js.map