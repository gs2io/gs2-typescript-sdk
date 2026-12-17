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
var DescribeMaintenanceModelsRequest = /** @class */ (function () {
    function DescribeMaintenanceModelsRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
    }
    DescribeMaintenanceModelsRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    DescribeMaintenanceModelsRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeMaintenanceModelsRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    DescribeMaintenanceModelsRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    DescribeMaintenanceModelsRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeMaintenanceModelsRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    DescribeMaintenanceModelsRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    DescribeMaintenanceModelsRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeMaintenanceModelsRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    DescribeMaintenanceModelsRequest.fromDict = function (data) {
        return new DescribeMaintenanceModelsRequest()
            .withNamespaceName(data["namespaceName"]);
    };
    DescribeMaintenanceModelsRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
        };
    };
    return DescribeMaintenanceModelsRequest;
}());
exports.default = DescribeMaintenanceModelsRequest;
//# sourceMappingURL=DescribeMaintenanceModelsRequest.js.map