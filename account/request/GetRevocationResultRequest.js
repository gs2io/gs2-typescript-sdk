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
var GetRevocationResultRequest = /** @class */ (function () {
    function GetRevocationResultRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.namespaceName = null;
        this.scheduleKey = null;
    }
    GetRevocationResultRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    GetRevocationResultRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetRevocationResultRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    GetRevocationResultRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    GetRevocationResultRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetRevocationResultRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    GetRevocationResultRequest.prototype.getNamespaceName = function () {
        return this.namespaceName;
    };
    GetRevocationResultRequest.prototype.setNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetRevocationResultRequest.prototype.withNamespaceName = function (namespaceName) {
        this.namespaceName = namespaceName;
        return this;
    };
    GetRevocationResultRequest.prototype.getScheduleKey = function () {
        return this.scheduleKey;
    };
    GetRevocationResultRequest.prototype.setScheduleKey = function (scheduleKey) {
        this.scheduleKey = scheduleKey;
        return this;
    };
    GetRevocationResultRequest.prototype.withScheduleKey = function (scheduleKey) {
        this.scheduleKey = scheduleKey;
        return this;
    };
    GetRevocationResultRequest.fromDict = function (data) {
        return new GetRevocationResultRequest()
            .withNamespaceName(data["namespaceName"])
            .withScheduleKey(data["scheduleKey"]);
    };
    GetRevocationResultRequest.prototype.toDict = function () {
        return {
            "namespaceName": this.getNamespaceName(),
            "scheduleKey": this.getScheduleKey(),
        };
    };
    return GetRevocationResultRequest;
}());
exports.default = GetRevocationResultRequest;
//# sourceMappingURL=GetRevocationResultRequest.js.map