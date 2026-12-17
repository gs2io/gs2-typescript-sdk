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
var DeleteMaintenanceModelMasterRequest = /** @class */ (function () {
    function DeleteMaintenanceModelMasterRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.maintenanceName = null;
    }
    DeleteMaintenanceModelMasterRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DeleteMaintenanceModelMasterRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DeleteMaintenanceModelMasterRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DeleteMaintenanceModelMasterRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.prototype.getMaintenanceName = function () {
        return this.maintenanceName;
    };
    DeleteMaintenanceModelMasterRequest.prototype.setMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.prototype.withMaintenanceName = function (maintenanceName) {
        this.maintenanceName = maintenanceName;
        return this;
    };
    DeleteMaintenanceModelMasterRequest.fromDict = function (data) {
        return new DeleteMaintenanceModelMasterRequest()
            .withNamespaceName(data["namespaceName"])
            .withMaintenanceName(data["maintenanceName"]);
    };
    DeleteMaintenanceModelMasterRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "maintenanceName": this.getMaintenanceName(),
        };
    };
    return DeleteMaintenanceModelMasterRequest;
}());
exports.default = DeleteMaintenanceModelMasterRequest;
//# sourceMappingURL=DeleteMaintenanceModelMasterRequest.js.map