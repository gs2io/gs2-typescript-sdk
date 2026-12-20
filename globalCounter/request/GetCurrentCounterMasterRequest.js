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
var GetCurrentCounterMasterRequest = /** @class */ (function () {
    function GetCurrentCounterMasterRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
    }
    GetCurrentCounterMasterRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetCurrentCounterMasterRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetCurrentCounterMasterRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetCurrentCounterMasterRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetCurrentCounterMasterRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetCurrentCounterMasterRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetCurrentCounterMasterRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetCurrentCounterMasterRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetCurrentCounterMasterRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetCurrentCounterMasterRequest.fromDict = function (data) {
        return new GetCurrentCounterMasterRequest()
            .withNamespaceName(data["namespaceName"]);
    };
    GetCurrentCounterMasterRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
        };
    };
    return GetCurrentCounterMasterRequest;
}());
exports.default = GetCurrentCounterMasterRequest;
//# sourceMappingURL=GetCurrentCounterMasterRequest.js.map