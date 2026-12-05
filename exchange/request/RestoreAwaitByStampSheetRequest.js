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
var RestoreAwaitByStampSheetRequest = /** @class */ (function () {
    function RestoreAwaitByStampSheetRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampSheet = null;
        this.keyId = null;
    }
    RestoreAwaitByStampSheetRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RestoreAwaitByStampSheetRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreAwaitByStampSheetRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RestoreAwaitByStampSheetRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RestoreAwaitByStampSheetRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreAwaitByStampSheetRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RestoreAwaitByStampSheetRequest.prototype.getStampSheet = function () {
        return this.stampSheet;
    };
    RestoreAwaitByStampSheetRequest.prototype.setStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    RestoreAwaitByStampSheetRequest.prototype.withStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    RestoreAwaitByStampSheetRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    RestoreAwaitByStampSheetRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    RestoreAwaitByStampSheetRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    RestoreAwaitByStampSheetRequest.fromDict = function (data) {
        return new RestoreAwaitByStampSheetRequest()
            .withStampSheet(data["stampSheet"])
            .withKeyId(data["keyId"]);
    };
    RestoreAwaitByStampSheetRequest.prototype.toDict = function () {
        return {
            "stampSheet": this.getStampSheet(),
            "keyId": this.getKeyId(),
        };
    };
    return RestoreAwaitByStampSheetRequest;
}());
exports.default = RestoreAwaitByStampSheetRequest;
//# sourceMappingURL=RestoreAwaitByStampSheetRequest.js.map