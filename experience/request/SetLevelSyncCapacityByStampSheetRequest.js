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
var SetLevelSyncCapacityByStampSheetRequest = /** @class */ (function () {
    function SetLevelSyncCapacityByStampSheetRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampSheet = null;
        this.keyId = null;
    }
    SetLevelSyncCapacityByStampSheetRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.getStampSheet = function () {
        return this.stampSheet;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.setStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.withStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    SetLevelSyncCapacityByStampSheetRequest.fromDict = function (data) {
        return new SetLevelSyncCapacityByStampSheetRequest()
            .withStampSheet(data["stampSheet"])
            .withKeyId(data["keyId"]);
    };
    SetLevelSyncCapacityByStampSheetRequest.prototype.toDict = function () {
        return {
            "stampSheet": this.getStampSheet(),
            "keyId": this.getKeyId(),
        };
    };
    return SetLevelSyncCapacityByStampSheetRequest;
}());
exports.default = SetLevelSyncCapacityByStampSheetRequest;
//# sourceMappingURL=SetLevelSyncCapacityByStampSheetRequest.js.map