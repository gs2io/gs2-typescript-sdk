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
var CreateMaintenanceModelMasterRequest = /** @class */ (function () {
    function CreateMaintenanceModelMasterRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.name = null;
        this.description = null;
        this.metadata = null;
        this.scheduleEventId = null;
        this.denySecurityPolicyId = null;
        this.allowUserIds = null;
    }
    CreateMaintenanceModelMasterRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    CreateMaintenanceModelMasterRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    CreateMaintenanceModelMasterRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    CreateMaintenanceModelMasterRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getName = function () {
        return this.name;
    };
    CreateMaintenanceModelMasterRequest.prototype.setName = function (name) {
        this.name = name;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withName = function (name) {
        this.name = name;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getDescription = function () {
        return this.description;
    };
    CreateMaintenanceModelMasterRequest.prototype.setDescription = function (description) {
        this.description = description;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withDescription = function (description) {
        this.description = description;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getMetadata = function () {
        return this.metadata;
    };
    CreateMaintenanceModelMasterRequest.prototype.setMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withMetadata = function (metadata) {
        this.metadata = metadata;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getScheduleEventId = function () {
        return this.scheduleEventId;
    };
    CreateMaintenanceModelMasterRequest.prototype.setScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withScheduleEventId = function (scheduleEventId) {
        this.scheduleEventId = scheduleEventId;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getDenySecurityPolicyId = function () {
        return this.denySecurityPolicyId;
    };
    CreateMaintenanceModelMasterRequest.prototype.setDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withDenySecurityPolicyId = function (denySecurityPolicyId) {
        this.denySecurityPolicyId = denySecurityPolicyId;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.getAllowUserIds = function () {
        return this.allowUserIds;
    };
    CreateMaintenanceModelMasterRequest.prototype.setAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    CreateMaintenanceModelMasterRequest.prototype.withAllowUserIds = function (allowUserIds) {
        this.allowUserIds = allowUserIds;
        return this;
    };
    CreateMaintenanceModelMasterRequest.fromDict = function (data) {
        return new CreateMaintenanceModelMasterRequest()
            .withNamespaceName(data["namespaceName"])
            .withName(data["name"])
            .withDescription(data["description"])
            .withMetadata(data["metadata"])
            .withScheduleEventId(data["scheduleEventId"])
            .withDenySecurityPolicyId(data["denySecurityPolicyId"])
            .withAllowUserIds(data.allowUserIds ?
            data.allowUserIds.map(function (item) {
                return item;
            }) : null);
    };
    CreateMaintenanceModelMasterRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "name": this.getName(),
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
    return CreateMaintenanceModelMasterRequest;
}());
exports.default = CreateMaintenanceModelMasterRequest;
//# sourceMappingURL=CreateMaintenanceModelMasterRequest.js.map