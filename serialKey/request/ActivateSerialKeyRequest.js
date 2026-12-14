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
var ActivateSerialKeyRequest = /** @class */ (function () {
    function ActivateSerialKeyRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.code = null;
    }
    ActivateSerialKeyRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    ActivateSerialKeyRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ActivateSerialKeyRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    ActivateSerialKeyRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    ActivateSerialKeyRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ActivateSerialKeyRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    ActivateSerialKeyRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    ActivateSerialKeyRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ActivateSerialKeyRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    ActivateSerialKeyRequest.prototype.getCode = function () {
        return this.code;
    };
    ActivateSerialKeyRequest.prototype.setCode = function (code) {
        this.code = code;
        return this;
    };
    ActivateSerialKeyRequest.prototype.withCode = function (code) {
        this.code = code;
        return this;
    };
    ActivateSerialKeyRequest.fromDict = function (data) {
        return new ActivateSerialKeyRequest()
            .withNamespaceName(data["namespaceName"])
            .withCode(data["code"]);
    };
    ActivateSerialKeyRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "code": this.getCode(),
        };
    };
    return ActivateSerialKeyRequest;
}());
exports.default = ActivateSerialKeyRequest;
//# sourceMappingURL=ActivateSerialKeyRequest.js.map