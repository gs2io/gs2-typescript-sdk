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
var GetMaintenanceModelRequest = /** @class */ (function () {
    function GetMaintenanceModelRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.maintenanceName = null;
    }
    GetMaintenanceModelRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetMaintenanceModelRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetMaintenanceModelRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetMaintenanceModelRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetMaintenanceModelRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetMaintenanceModelRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetMaintenanceModelRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetMaintenanceModelRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetMaintenanceModelRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetMaintenanceModelRequest.prototype.getMaintenanceName = function () {
        return this.maintenanceName;
    };
    GetMaintenanceModelRequest.prototype.setMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    GetMaintenanceModelRequest.prototype.withMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    GetMaintenanceModelRequest.fromDict = function (data) {
        return new GetMaintenanceModelRequest()
            .withNamespaceName(data["namespaceName"])
            .withMaintenanceName(data["maintenanceName"]);
    };
    GetMaintenanceModelRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "maintenanceName": this.getMaintenanceName(),
        };
    };
    return GetMaintenanceModelRequest;
}());
exports.default = GetMaintenanceModelRequest;
//# sourceMappingURL=GetMaintenanceModelRequest.js.map