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
var InvalidateSerialKeyRequest = /** @class */ (function () {
    function InvalidateSerialKeyRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.code = null;
    }
    InvalidateSerialKeyRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    InvalidateSerialKeyRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    InvalidateSerialKeyRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    InvalidateSerialKeyRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    InvalidateSerialKeyRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    InvalidateSerialKeyRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    InvalidateSerialKeyRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    InvalidateSerialKeyRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    InvalidateSerialKeyRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    InvalidateSerialKeyRequest.prototype.getCode = function () {
        return this.code;
    };
    InvalidateSerialKeyRequest.prototype.setCode = function (code) {
        this.code = code;
        return this;
    };
    InvalidateSerialKeyRequest.prototype.withCode = function (code) {
        this.code = code;
        return this;
    };
    InvalidateSerialKeyRequest.fromDict = function (data) {
        return new InvalidateSerialKeyRequest()
            .withNamespaceName(data["namespaceName"])
            .withCode(data["code"]);
    };
    InvalidateSerialKeyRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "code": this.getCode(),
        };
    };
    return InvalidateSerialKeyRequest;
}());
exports.default = InvalidateSerialKeyRequest;
//# sourceMappingURL=InvalidateSerialKeyRequest.js.map