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
var BatchRevertReceiveByStampSheetRequest = /** @class */ (function () {
    function BatchRevertReceiveByStampSheetRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampSheet = null;
        this.keyId = null;
    }
    BatchRevertReceiveByStampSheetRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.getStampSheet = function () {
        return this.stampSheet;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.setStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.withStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    BatchRevertReceiveByStampSheetRequest.fromDict = function (data) {
        return new BatchRevertReceiveByStampSheetRequest()
            .withStampSheet(data["stampSheet"])
            .withKeyId(data["keyId"]);
    };
    BatchRevertReceiveByStampSheetRequest.prototype.toDict = function () {
        return {
            "stampSheet": this.getStampSheet(),
            "keyId": this.getKeyId(),
        };
    };
    return BatchRevertReceiveByStampSheetRequest;
}());
exports.default = BatchRevertReceiveByStampSheetRequest;
//# sourceMappingURL=BatchRevertReceiveByStampSheetRequest.js.map