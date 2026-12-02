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
var SubLevelSyncCapacityByStampTaskRequest = /** @class */ (function () {
    function SubLevelSyncCapacityByStampTaskRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampTask = null;
        this.keyId = null;
    }
    SubLevelSyncCapacityByStampTaskRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.getStampTask = function () {
        return this.stampTask;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.setStampTask = function (stampTask) {
        this.stampTask = stampTask;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.withStampTask = function (stampTask) {
        this.stampTask = stampTask;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    SubLevelSyncCapacityByStampTaskRequest.fromDict = function (data) {
        return new SubLevelSyncCapacityByStampTaskRequest()
            .withStampTask(data["stampTask"])
            .withKeyId(data["keyId"]);
    };
    SubLevelSyncCapacityByStampTaskRequest.prototype.toDict = function () {
        return {
            "stampTask": this.getStampTask(),
            "keyId": this.getKeyId(),
        };
    };
    return SubLevelSyncCapacityByStampTaskRequest;
}());
exports.default = SubLevelSyncCapacityByStampTaskRequest;
//# sourceMappingURL=SubLevelSyncCapacityByStampTaskRequest.js.map