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
var RecoverStaminaByRateByStampSheetRequest = /** @class */ (function () {
    function RecoverStaminaByRateByStampSheetRequest() {
        this.requestId = null;
        this.contextStack = null;
        this.stampSheet = null;
        this.keyId = null;
    }
    RecoverStaminaByRateByStampSheetRequest.prototype.getRequestId = function () {
        return this.requestId;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.setRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.withRequestId = function (requestId) {
        this.requestId = requestId;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.getContextStack = function () {
        return this.contextStack;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.setContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.withContextStack = function (contextStack) {
        this.contextStack = contextStack;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.getStampSheet = function () {
        return this.stampSheet;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.setStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.withStampSheet = function (stampSheet) {
        this.stampSheet = stampSheet;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.getKeyId = function () {
        return this.keyId;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.setKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.withKeyId = function (keyId) {
        this.keyId = keyId;
        return this;
    };
    RecoverStaminaByRateByStampSheetRequest.fromDict = function (data) {
        return new RecoverStaminaByRateByStampSheetRequest()
            .withStampSheet(data["stampSheet"])
            .withKeyId(data["keyId"]);
    };
    RecoverStaminaByRateByStampSheetRequest.prototype.toDict = function () {
        return {
            "stampSheet": this.getStampSheet(),
            "keyId": this.getKeyId(),
        };
    };
    return RecoverStaminaByRateByStampSheetRequest;
}());
exports.default = RecoverStaminaByRateByStampSheetRequest;
//# sourceMappingURL=RecoverStaminaByRateByStampSheetRequest.js.map