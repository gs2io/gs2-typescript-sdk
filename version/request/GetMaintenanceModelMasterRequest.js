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
var GetMaintenanceModelMasterRequest = /** @class */ (function () {
    function GetMaintenanceModelMasterRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.maintenanceName = null;
    }
    GetMaintenanceModelMasterRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetMaintenanceModelMasterRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetMaintenanceModelMasterRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetMaintenanceModelMasterRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetMaintenanceModelMasterRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetMaintenanceModelMasterRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetMaintenanceModelMasterRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetMaintenanceModelMasterRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetMaintenanceModelMasterRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetMaintenanceModelMasterRequest.prototype.getMaintenanceName = function () {
        return this.maintenanceName;
    };
    GetMaintenanceModelMasterRequest.prototype.setMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    GetMaintenanceModelMasterRequest.prototype.withMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    GetMaintenanceModelMasterRequest.fromDict = function (data) {
        return new GetMaintenanceModelMasterRequest()
            .withNamespaceName(data["namespaceName"])
            .withMaintenanceName(data["maintenanceName"]);
    };
    GetMaintenanceModelMasterRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "maintenanceName": this.getMaintenanceName(),
        };
    };
    return GetMaintenanceModelMasterRequest;
}());
exports.default = GetMaintenanceModelMasterRequest;
//# sourceMappingURL=GetMaintenanceModelMasterRequest.js.map